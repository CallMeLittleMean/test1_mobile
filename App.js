import React from 'react';
import { SafeAreaView, View, Text, ScrollView, Image, TextInput, StyleSheet, Platform, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const CARD_WIDTH = Math.round(SCREEN_WIDTH * 0.60);
const CARD_HEIGHT = 220;

const LANGS = [
  { name: 'C', uri: 'https://img.icons8.com/color/256/000000/c-programming.png' },
  { name: 'C++', uri: 'https://img.icons8.com/color/256/000000/c-plus-plus-logo.png' },
  { name: 'Elixir', uri: 'https://user-images.githubusercontent.com/39904003/146365575-c658ac00-c0e8-42aa-8341-78c7bd5d6678.png' }, // thử link này
  { name: 'Java', uri: 'https://img.icons8.com/color/256/000000/java-coffee-cup-logo.png' },
  { name: 'JavaScript', uri: 'https://img.icons8.com/color/256/000000/javascript.png' },
  { name: 'Python', uri: 'https://img.icons8.com/color/256/000000/python.png' },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Programming Languages</Text>

        <View style={styles.carouselWrap}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            decelerationRate={0.9}
            snapToInterval={CARD_WIDTH + 16} // card width + marginRight
            snapToAlignment="start"
            pagingEnabled={false}
          >
            {LANGS.map((l, i) => (
              <View key={l.name} style={[styles.card, i === LANGS.length - 1 && { marginRight: 32 }]}>
                <View style={styles.cardInner}>
                  <Image source={{ uri: l.uri }} style={styles.image} resizeMode="contain" />
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

       <TextInput
  style={styles.input}
  placeholder={"What is your favorite programming language from the list above?"}
  placeholderTextColor="#6b6b6b"
  multiline={true}
  numberOfLines={3}
  textAlignVertical="top"
  underlineColorAndroid="transparent"
  allowFontScaling={true}
/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 24 : 16,
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 18,
    color: '#9a9a9a',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 12,
    letterSpacing: 2,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  carouselWrap: {
    height: CARD_HEIGHT + 20,
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginRight: 16,
    borderWidth: 3,
    borderColor: '#111',
    backgroundColor: '#d9ad6f', // tan-ish background inside card
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInner: {
    width: '92%',
    height: '92%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d9ad6f',
  },
  image: {
    width: CARD_WIDTH * 0.6,
    height: CARD_WIDTH * 0.6,
  },
  input: {
    marginTop: 28,
    marginHorizontal: 18,
    height: 72,
    borderWidth: 2,
    borderColor: '#111',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingTop: 12,
    fontSize: 15,
    backgroundColor: '#fff',
  },
});
