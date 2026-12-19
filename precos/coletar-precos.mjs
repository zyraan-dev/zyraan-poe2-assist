// Banco de preços do Zyraan PoE2 Assist (docs/price-check-unicos.md, seção 5, opção B, aprovada em 19/12/2026).
//
// Roda de hora em hora no GitHub Actions (precos.yml): baixa do poe.ninja as mesmas páginas que o app usa (moedas e os
// 7 tipos de único) de cada liga de economia de PoE2, guarda só os campos que o app lê e grava um arquivo por página:
//
//   <saída>/indice.json             { fonte, at, leagues: [{ name, slug, indexed, hardcore }], pages }
//   <saída>/<slug-da-liga>/<Tipo>.json   { fonte, at, league, type, data }
//
// O app baixa esses arquivos do ramo "precos" do repositório (como já baixa dados/) e só pergunta ao poe.ninja direto
// quando o arquivo tem mais de 3 horas ou não existe. Assim o poe.ninja recebe ~80 pedidos por hora no total, qualquer
// que seja o número de usuários (a documentação dele pede um servidor próprio no meio para apps de computador).
// Nada aqui fala com o site de trade da GGG.
//
// Uso: node coletar-precos.mjs <pasta de saída> [pasta com a coleta anterior]
// Página que falhar duas vezes fica com o arquivo da coleta anterior (o app vê a idade pelo "at" e decide).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const NINJA = 'https://poe.ninja';
const AGENT = 'ZyraanPoE2Assist-precos/1 (+https://github.com/zyraan-dev/zyraan-poe2-assist)';
/** Páginas de câmbio (as mesmas do app: main/src/trade/trade.cjs, EXCHANGE_PAGES). */
export const EXCHANGE_PAGES = [
  'Currency', 'Fragments', 'Abyss', 'UncutGems', 'LineageSupportGems', 'Essences', 'SoulCores', 'Idols', 'Runes',
  'Ritual', 'Expedition', 'Delirium', 'Breach',
];
/** Páginas de único (UNIQUE_PAGES no app). */
export const UNIQUE_PAGES = [
  'UniqueWeapons', 'UniqueArmours', 'UniqueAccessories', 'UniqueFlasks', 'UniqueCharms', 'UniqueJewels', 'UniqueTablets',
];
/** No máximo estas ligas por coleta (o poe.ninja costuma listar 4: a liga, a HC, Standard e Hardcore). */
const MAX_LEAGUES = 6;
/** Pausa entre dois pedidos ao poe.ninja. */
const PAUSE_MS = 1500;
/** Tempo máximo de um pedido ao poe.ninja. */
const REQUEST_TIMEOUT_MS = 30000;

/** Nome de pasta da liga: "Rise of the Abyssal" → "rise-of-the-abyssal" (o app calcula igual). */
export const leagueSlug = (name) =>
  String(name)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'liga';

const pick = (o, keys) => {
  const out = {};
  for (const k of keys) if (o && o[k] !== undefined) out[k] = o[k];
  return out;
};
const mods = (list) => (Array.isArray(list) ? list.map((m) => pick(m, ['text', 'optional'])) : []);
const spark = (s) => (s ? pick(s, ['totalChange', 'data']) : undefined);

/** Página de câmbio só com o que o app lê (readExchangeOverview). */
export function trimExchange(j) {
  return {
    core: pick(j?.core, ['primary', 'rates']),
    items: (j?.items || []).map((it) => pick(it, ['id', 'name', 'detailsId', 'image'])),
    lines: (j?.lines || []).map((l) => ({
      ...pick(l, ['id', 'primaryValue', 'volumePrimaryValue']),
      sparkline: spark(l.sparkline),
    })),
  };
}

/** Página de único só com o que o app lê (readUniqueOverview), mais as faixas dos modificadores. */
export function trimUnique(j) {
  return {
    core: pick(j?.core, ['primary', 'rates']),
    lines: (j?.lines || []).map((l) => ({
      ...pick(l, ['id', 'detailsId', 'name', 'baseType', 'icon', 'levelRequired', 'category', 'primaryValue', 'listingCount']),
      sparkLine: spark(l.sparkLine),
      implicitModifiers: mods(l.implicitModifiers),
      explicitModifiers: mods(l.explicitModifiers),
    })),
  };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(fetcher, url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetcher(url, {
        headers: { Accept: 'application/json', 'User-Agent': AGENT },
        // Um pedido parado não pode segurar a coleta inteira (o fluxo tem 20 min).
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (res.ok) return await res.json();
      if (res.status === 404) return null;
    } catch {
      /* rede: tenta de novo uma vez */
    }
    await sleep(attempt ? 0 : 5000);
  }
  return null;
}

/**
 * Uma coleta completa. `fetcher` é o fetch global (trocado nos testes), `pause` o intervalo entre pedidos.
 * Devolve um resumo { leagues, ok, kept, failed }.
 */
export async function collect({ out, previous = '', fetcher = fetch, pause = PAUSE_MS, now = () => Date.now() }) {
  const index = await getJson(fetcher, `${NINJA}/poe2/api/data/index-state`);
  const leagues = (Array.isArray(index?.economyLeagues) ? index.economyLeagues : [])
    .filter((l) => typeof l?.name === 'string' && l.name)
    .slice(0, MAX_LEAGUES)
    .map((l) => ({ name: l.name, slug: leagueSlug(l.name), indexed: !!l.indexed, hardcore: !!l.hardcore }));
  if (!leagues.length) throw new Error('poe.ninja não devolveu a lista de ligas');

  const summary = { leagues: leagues.length, ok: 0, kept: 0, failed: 0 };
  fs.mkdirSync(out, { recursive: true });
  const pages = [...EXCHANGE_PAGES, ...UNIQUE_PAGES];
  for (const league of leagues) {
    const dir = path.join(out, league.slug);
    fs.mkdirSync(dir, { recursive: true });
    for (const type of pages) {
      const unique = type.startsWith('Unique');
      const api = unique ? 'stash/current/item/overview' : 'exchange/current/overview';
      const url = `${NINJA}/poe2/api/economy/${api}?league=${encodeURIComponent(league.name)}&type=${type}`;
      const j = await getJson(fetcher, url);
      const file = path.join(dir, `${type}.json`);
      if (j && Array.isArray(j.lines)) {
        const data = unique ? trimUnique(j) : trimExchange(j);
        fs.writeFileSync(file, JSON.stringify({ fonte: 'poe.ninja', at: now(), league: league.name, type, data }));
        summary.ok++;
      } else {
        const old = previous && path.join(previous, league.slug, `${type}.json`);
        if (old && fs.existsSync(old)) {
          fs.copyFileSync(old, file);
          summary.kept++;
        } else summary.failed++;
      }
      if (pause) await sleep(pause);
    }
  }
  fs.writeFileSync(
    path.join(out, 'indice.json'),
    JSON.stringify({ fonte: 'poe.ninja', at: now(), leagues, pages }, null, 1),
  );
  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [out, previous] = process.argv.slice(2);
  if (!out) {
    console.error('uso: node coletar-precos.mjs <pasta de saída> [pasta da coleta anterior]');
    process.exit(2);
  }
  collect({ out, previous })
    .then((s) => {
      console.log(`ligas ${s.leagues}; páginas novas ${s.ok}, mantidas da coleta anterior ${s.kept}, sem dado ${s.failed}`);
      // Sem nenhuma página nova não há o que publicar: o ramo fica como estava.
      process.exit(s.ok > 0 ? 0 : 1);
    })
    .catch((err) => {
      console.error(String(err?.message || err));
      process.exit(1);
    });
}
