import { Search as SearchIcon } from 'lucide-react-native';
import { StyleSheet, TextInput, View } from 'react-native';

export function Search() {
  return (
    <View style={styles.container}>
      <SearchIcon size={24} color="#25a244" />

      <TextInput
        placeholder="Search your food"
        placeholderTextColor="#666"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '90%',
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#e9edc9',
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    padding: 10,
  },
});
