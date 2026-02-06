import PayslipListItem from '@/components/payslips/payslip-list-item';
import { SearchBar } from '@/components/search-bar';
import { SortModal } from '@/components/sort-modal';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useAppSelector } from '@/store/hooks';
import { styles } from '@/ui/payslips.styles';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { DateTime } from 'luxon';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, View } from 'react-native';

export default function PayslipListScreen() {
  const payslips = useAppSelector((state) => state.payslips.list);
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isModalVisible, setIsModalVisible] = useState(false);

  const tintColor = useThemeColor({}, 'tint');
  const backgroundColor = useThemeColor({}, 'background');

  const filteredAndSortedPayslips = useMemo(() => {
    let result = [...payslips];

    if (searchQuery) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    result.sort((a, b) => {
      const dateA = DateTime.fromISO(a.fromDate).toMillis();
      const dateB = DateTime.fromISO(b.fromDate).toMillis();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

    return result;
  }, [payslips, searchQuery, sortOrder]);

  const selectSortOrder = (order: 'asc' | 'desc') => {
    setSortOrder(order);
    setIsModalVisible(false);
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onClear={() => setSearchQuery('')}
          />
        </View>
        <Pressable
          style={styles.funnelButton}
          onPress={() => setIsModalVisible(true)}
        >
          <Ionicons name="funnel-outline" size={22} color={tintColor} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.listScrollContent}>
        <FlatList
          data={filteredAndSortedPayslips}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PayslipListItem item={item} />}
          scrollEnabled={false}
          contentContainerStyle={styles.flatListContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <ThemedText style={styles.emptyText}>
                No payslips found
              </ThemedText>
            </View>
          }
        />
      </ScrollView>

      <SortModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        sortOrder={sortOrder}
        onSelectOrder={selectSortOrder}
      />
    </View>
  );
}
