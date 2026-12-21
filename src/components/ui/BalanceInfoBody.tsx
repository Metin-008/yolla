import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { INK, LINE } from './ui';
import { px } from '../../theme';

const chips = [
  ['#fff', '#E5316B', 'iD'],
  ['#fff', '#2E6FD9', 'Bk'],
  ['#2B6FD1', '#fff', 'P'],
  ['#111', '#F5A524', 'MC'],
  ['#1A2B7A', '#fff', 'V'],
  ['#38A7DB', '#fff', 'AX'],
  ['#1D5FB8', '#fff', 'DC'],
  ['#fff', '#3FA85B', 'Mp'],
  ['#3D6FD0', '#fff', 'JC'],
];

const faq = [
  ['Balansım niyə mənfidir?', 'Əvvəlki sifarişin ödənişi uğursuz olubsa balansınız mənfi ola bilər. Balansı doldurmaqla və ya yeni sifariş verməklə bağlaya bilərsiniz.'],
  ['Kimsə balansımı artırıb...', 'Dəstək komandası əvvəlki sifarişiniz üçün sizə pul geri qaytarmış ola bilər.'],
  ['Balansın müddəti bitə bilərmi?', ['Kəşbek kimi qazanılan balansın müddəti bitə bilər. Bitməzdən əvvəl sizə xatırlatma göndərəcəyik.', 'Başqa yolla əlavə edilən balansın müddəti bitmir.']],
  ['Balansı çıxara bilərəm?', 'Xeyr. Balansı əksər məhsullar üçün istifadə etmək olar, amma geri ödəniş edilmir.'],
  ['Balansı ödəmək üçün hansı üsullardan istifadə edə bilərəm?', 'Bank kartlarından və ya mobil cüzdanlardan istifadə edə bilərsiniz. Daha çox üsul tezliklə əlavə olunacaq.'],
  ['Başqa ölkəyə getdikdə balansım niyə dəyişdi?', 'Balans olduğunuz ölkənin valyutası ilə işləyir. Digər valyutalardakı balansınız saxlanılır və həmin ölkəyə qayıdanda aktiv olur.'],
] as const;

export function BalanceInfoBody({ onScrolled }: { onScrolled: (v: boolean) => void }) {
  return (
    <ScrollView
      scrollEventThrottle={16}
      onScroll={(e) => onScrolled(e.nativeEvent.contentOffset.y > px(10))}
      contentContainerStyle={{ paddingHorizontal: px(40), paddingBottom: px(120) }}
      showsVerticalScrollIndicator
    >
      <Animated.View entering={FadeInDown.duration(300)}>
        <Text style={[styles.h, { marginTop: px(34) }]}>Balans nədir?</Text>
          <Text style={styles.p}>Balans Yolla məhsullarına ödəniş etmək üçün istifadə olunan tətbiqdaxili virtual ödəniş üsuludur.</Text>

          <Text style={[styles.h, { marginTop: px(34) }]}>Balansı necə doldura bilərəm?</Text>
          <Text style={styles.p}>Təəssüf ki, hazırda sıfır və ya müsbət balansınız varsa, onu doldurmaq mümkün deyil. Bu üzərində işləyirik!</Text>
          <Text style={[styles.p, { marginTop: px(26) }]}>Mənfi balansınız varsa, onu bağlamaq üçün bank və ya kredit kartlarından istifadə edə bilərsiniz.</Text>
          <Text style={[styles.p, { marginTop: px(26) }]}>Bundan başqa, balansınız geri ödənişlər vasitəsilə də artırıla bilər.</Text>

          <View style={styles.chips}>
            {chips.map(([bg, fg, t]) => (
              <View key={t} style={[styles.chip, { backgroundColor: bg, borderWidth: bg === '#fff' ? 1 : 0, borderColor: LINE }]}>
                <Text style={[styles.chipText, { color: fg }]}>{t}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.h, { marginTop: px(40) }]}>Necə istifadə edə bilərəm?</Text>
          <Text style={styles.p}>Balansınız sifarişinizə avtomatik tətbiq olunur. Balansınız bitərsə, qalan məbləği ödəmək üçün başqa ödəniş üsulundan istifadə edəcəyik.</Text>

          <View style={styles.sep} />

          <Text style={[styles.h, { marginTop: px(34) }]}>Tez-tez verilən suallar</Text>
          {faq.map(([q, a]) => (
            <View key={q} style={{ marginTop: px(40) }}>
              <Text style={styles.q}>{q}</Text>
              {(Array.isArray(a) ? a : [a]).map((t, i) => (
                <Text key={i} style={[styles.p, i > 0 && { marginTop: px(26) }]}>
                  {t}
                </Text>
              ))}
            </View>
          ))}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  h: { fontSize: px(35), lineHeight: px(45), fontWeight: '500', color: INK },
  p: { fontSize: px(25), lineHeight: px(35), color: INK, marginTop: px(6) },
  q: { fontSize: px(25), lineHeight: px(35), fontWeight: '600', color: INK },
  chips: { flexDirection: 'row', gap: px(5), marginTop: px(28) },
  chip: { width: px(40), height: px(28), borderRadius: px(5), alignItems: 'center', justifyContent: 'center' },
  chipText: { fontSize: px(10), fontWeight: '800' },
  sep: { height: StyleSheet.hairlineWidth * 2, backgroundColor: LINE, marginTop: px(70) },
});
