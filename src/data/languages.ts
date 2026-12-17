export type Lang = { name: string; flag: string };

const RAW = `Almanca|DE;Ərəbcə, Misir|EG;Ərəbcə, Səudiyyə Ərəbistanı|SA;Azərbaycanca|AZ;Belarusca|BY;Benqal dili|BD;Birma dili|MM;Danimarkaca|DK;Ermənicə|AM;Estonca|EE;Farsca|IR;Fin dili|FI;Fransızca|FR;Gürcücə|GE;Hind dili|IN;Holland dili|NL;İngiliscə|GB;İspanca|ES;İsveçcə|SE;İtalyanca|IT;Yapon dili|JP;Qazaxca|KZ;Koreya dili|KR;Çincə|CN;Latış dili|LV;Litva dili|LT;Macarca|HU;Norveçcə|NO;Özbəkcə|UZ;Polyakca|PL;Portuqalca|PT;Rumınca|RO;Rusca|RU;Serb dili|RS;Slovakca|SK;Türkcə|TR;Ukraynaca|UA;Urdu dili|PK;Vyetnamca|VN;Yunanca|GR;Çex dili|CZ`;

export const languages: Lang[] = RAW.split(';')
  .map((r) => {
    const [name, flag] = r.split('|');
    return { name, flag };
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'az'));

export function groupLanguages(list: Lang[]) {
  const m = new Map<string, Lang[]>();
  for (const l of list) {
    const k = l.name[0].toLocaleUpperCase('az');
    m.set(k, [...(m.get(k) ?? []), l]);
  }
  return [...m.entries()].map(([title, data]) => ({ title, data }));
}

export const relations = ['Həyat yoldaşı və ya partnyor', 'Valideyn', 'Digər ailə üzvü', 'Dost və ya iş yoldaşı'];
