// kod|ad|telefon kodu
const RAW = `AF|Əfqanıstan|93;AL|Albaniya|355;DZ|Əlcəzair|213;AS|Amerika Samoası|1;AD|Andorra|376;AO|Anqola|244;AI|Anqilya|1;AG|Antiqua və Barbuda|1;AR|Argentina|54;AM|Ermənistan|374;AW|Aruba|297;AU|Avstraliya|61;AT|Avstriya|43;AZ|Azərbaycan|994;BS|Baham adaları|1;BH|Bəhreyn|973;BD|Banqladeş|880;BB|Barbados|1;BY|Belarus|375;BE|Belçika|32;BZ|Beliz|501;BJ|Benin|229;BM|Bermud adaları|1;BT|Butan|975;BO|Boliviya|591;BA|Bosniya və Herseqovina|387;BW|Botsvana|267;BR|Braziliya|55;BN|Bruney|673;BG|Bolqarıstan|359;BF|Burkina-Faso|226;BI|Burundi|257;KH|Kamboca|855;CM|Kamerun|237;CA|Kanada|1;CV|Kabo-Verde|238;KY|Kayman adaları|1;CF|Mərkəzi Afrika Respublikası|236;TD|Çad|235;CL|Çili|56;CN|Çin|86;CO|Kolumbiya|57;KM|Komor adaları|269;CG|Konqo|242;CD|Konqo Demokratik Respublikası|243;CR|Kosta-Rika|506;CI|Kot-d'İvuar|225;HR|Xorvatiya|385;CU|Kuba|53;CY|Kipr|357;CZ|Çexiya|420;DK|Danimarka|45;DJ|Cibuti|253;DM|Dominika|1;DO|Dominikan Respublikası|1;EC|Ekvador|593;EG|Misir|20;SV|Salvador|503;GQ|Ekvatorial Qvineya|240;ER|Eritreya|291;EE|Estoniya|372;SZ|Esvatini|268;ET|Efiopiya|251;FO|Farer adaları|298;FJ|Fici|679;FI|Finlandiya|358;FR|Fransa|33;PF|Fransa Polineziyası|689;GA|Qabon|241;GM|Qambiya|220;GE|Gürcüstan|995;DE|Almaniya|49;GH|Qana|233;GI|Cəbəllütariq|350;GR|Yunanıstan|30;GL|Qrenlandiya|299;GD|Qrenada|1;GU|Quam|1;GT|Qvatemala|502;GN|Qvineya|224;GW|Qvineya-Bisau|245;GY|Qayana|592;HT|Haiti|509;HN|Honduras|504;HK|Honkonq|852;HU|Macarıstan|36;IS|İslandiya|354;IN|Hindistan|91;ID|İndoneziya|62;IR|İran|98;IQ|İraq|964;IE|İrlandiya|353;IM|Men adası|44;IL|İsrail|972;IT|İtaliya|39;JM|Yamayka|1;JP|Yaponiya|81;JE|Cersi|44;JO|İordaniya|962;KZ|Qazaxıstan|7;KE|Keniya|254;KI|Kiribati|686;XK|Kosovo|383;KW|Küveyt|965;KG|Qırğızıstan|996;LA|Laos|856;LV|Latviya|371;LB|Livan|961;LS|Lesoto|266;LR|Liberiya|231;LY|Liviya|218;LI|Lixtenşteyn|423;LT|Litva|370;LU|Lüksemburq|352;MO|Makao|853;MG|Madaqaskar|261;MW|Malavi|265;MY|Malayziya|60;MV|Maldiv adaları|960;ML|Mali|223;MT|Malta|356;MH|Marşal adaları|692;MQ|Martinika|596;MR|Mavritaniya|222;MU|Mavriki|230;MX|Meksika|52;FM|Mikroneziya|691;MD|Moldova|373;MC|Monako|377;MN|Monqolustan|976;ME|Monteneqro|382;MA|Mərakeş|212;MZ|Mozambik|258;MM|Myanma|95;NA|Namibiya|264;NR|Nauru|674;NP|Nepal|977;NL|Niderland|31;NC|Yeni Kaledoniya|687;NZ|Yeni Zelandiya|64;NI|Nikaraqua|505;NE|Niger|227;NG|Nigeriya|234;KP|Şimali Koreya|850;MK|Şimali Makedoniya|389;NO|Norveç|47;OM|Oman|968;PK|Pakistan|92;PW|Palau|680;PS|Fələstin|970;PA|Panama|507;PG|Papua-Yeni Qvineya|675;PY|Paraqvay|595;PE|Peru|51;PH|Filippin|63;PL|Polşa|48;PT|Portuqaliya|351;PR|Puerto-Riko|1;QA|Qətər|974;RE|Reyunyon|262;RO|Rumıniya|40;RU|Rusiya|7;RW|Ruanda|250;KN|Sent-Kits və Nevis|1;LC|Sent-Lusiya|1;VC|Sent-Vinsent və Qrenadinlər|1;WS|Samoa|685;SM|San-Marino|378;ST|San-Tome və Prinsipi|239;SA|Səudiyyə Ərəbistanı|966;SN|Seneqal|221;RS|Serbiya|381;SC|Seyşel adaları|248;SL|Syerra-Leone|232;SG|Sinqapur|65;SK|Slovakiya|421;SI|Sloveniya|386;SB|Solomon adaları|677;SO|Somali|252;ZA|Cənubi Afrika|27;KR|Cənubi Koreya|82;SS|Cənubi Sudan|211;ES|İspaniya|34;LK|Şri-Lanka|94;SD|Sudan|249;SR|Surinam|597;SE|İsveç|46;CH|İsveçrə|41;SY|Suriya|963;TW|Tayvan|886;TJ|Tacikistan|992;TZ|Tanzaniya|255;TH|Tailand|66;TL|Şərqi Timor|670;TG|Toqo|228;TO|Tonqa|676;TT|Trinidad və Tobaqo|1;TN|Tunis|216;TR|Türkiyə|90;TM|Türkmənistan|993;TV|Tuvalu|688;UG|Uqanda|256;UA|Ukrayna|380;AE|Birləşmiş Ərəb Əmirlikləri|971;GB|Birləşmiş Krallıq|44;US|Amerika Birləşmiş Ştatları|1;VI|ABŞ Virgin adaları|1;UY|Uruqvay|598;UZ|Özbəkistan|998;VU|Vanuatu|678;VA|Vatikan|39;VE|Venesuela|58;VN|Vyetnam|84;YE|Yəmən|967;ZM|Zambiya|260;ZW|Zimbabve|263`;

export type Country = { code: string; name: string; dial: string; emoji: string };

const flag = (code: string) => String.fromCodePoint(...[...code].map((c) => 127397 + c.charCodeAt(0)));

export const countries: Country[] = RAW.split(';')
  .map((r) => {
    const [code, name, dial] = r.split('|');
    return { code, name, dial, emoji: flag(code) };
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'az'));

export const countryByCode = (code: string) => countries.find((c) => c.code === code) ?? countries.find((c) => c.code === 'AZ')!;

export function groupByLetter(list: Country[]) {
  const map = new Map<string, Country[]>();
  for (const c of list) {
    const l = c.name[0].toLocaleUpperCase('az');
    map.set(l, [...(map.get(l) ?? []), c]);
  }
  return [...map.entries()].map(([title, data]) => ({ title, data }));
}
