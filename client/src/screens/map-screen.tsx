import { useState } from 'react';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { Chip } from '@/components/chip';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

// The library floor plans shown in the floor selector, in display order.
// `selectedFloor` indexes into this array, so the order here defines the
// order of the floor buttons. `places` names what is printed on each plan.
const FLOORS = [
  { label: 'Floor 2', image: require('@/assets/images/Library_Floor_2_Map.png'), places: "Peet's, Commons Square, relaxed seating and the CIT help desk" },
  { label: 'Floor 3', image: require('@/assets/images/Library_Floor_3_Map.png'), places: 'Reservable study rooms, group tables and the research help desk' },
  { label: 'Floor 4', image: require('@/assets/images/Library_Floor_4_Map.png'), places: 'Study carrels, group tables and the H. Henry Meeter Center' },
  { label: 'Floor 5', image: require('@/assets/images/Library_Floor_5_Map.png'), places: 'Group tables, study carrels and the general collection' },
];

/**
 * Map screen: shows an embedded Google Maps widget of the campus and an
 * interactive floor selector for Hekman Library. Selecting a floor button
 * swaps the displayed floor plan image.
 */
export function MapScreen() {
  // Index of the currently selected floor in FLOORS (0 = Floor 2).
  const [selectedFloor, setSelectedFloor] = useState(0);
  const floor = FLOORS[selectedFloor];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <AppHeader title="Campus map" subtitle="Calvin University and Hekman Library floor plans" />

        <View style={styles.section}>
          <Text style={styles.title}>Campus</Text>
          <View style={styles.campusMapCard}>
            <WebView
              source={{ uri: 'https://www.google.com/maps/search/?api=1&query=Calvin+University%2C+3201+Burton+SE%2C+Grand+Rapids%2C+MI+49546' }}
              style={styles.campusMap}
              javaScriptEnabled
              domStorageEnabled
              startInLoadingState
              accessibilityLabel="Google map of Calvin University campus"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.title}>Hekman Library floors</Text>

          <View style={styles.floorRow}>
            {FLOORS.map((entry, index) => (
              <Chip
                key={entry.label}
                label={entry.label}
                selected={selectedFloor === index}
                onPress={() => setSelectedFloor(index)}
              />
            ))}
          </View>

          <View style={styles.mapCard}>
            <Image
              source={floor.image}
              style={styles.mapImage}
              contentFit="contain"
              accessibilityLabel={`Hekman Library ${floor.label} plan: ${floor.places}`}
            />
            <Text style={styles.mapPlaces}>{floor.places}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: 32,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
    gap: 12,
  },
  title: {
    fontFamily: Typography.semiBold,
    fontSize: 18,
    color: Colors.textPrimary,
  },
  floorRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  mapCard: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  campusMapCard: {
    overflow: 'hidden',
    height: 360,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  campusMap: {
    flex: 1,
  },
  mapImage: {
    width: '100%',
    // The plans' own shape, so they fill the card; capped for wide screens.
    aspectRatio: 1545 / 2000,
    maxHeight: 560,
    // The plans are drawn on white.
    backgroundColor: Colors.white,
  },
  mapPlaces: {
    fontFamily: Typography.medium,
    fontSize: 13,
    color: Colors.textSecondary,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});
