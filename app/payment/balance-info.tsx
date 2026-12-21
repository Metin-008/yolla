import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { BalanceInfoBody } from '../../src/components/ui/BalanceInfoBody';
import { SheetHeader } from '../../src/components/sheets/sheet';

export default function BalanceInfo() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  return (
    <View style={styles.root}>
      <SheetHeader title="Balans nədir?" onClose={() => router.back()} scrolled={scrolled} />
      <BalanceInfoBody onScrolled={setScrolled} />
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: '#fff' } });
