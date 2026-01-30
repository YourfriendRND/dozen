import { StyleSheet, Dimensions } from 'react-native';

const { height } = Dimensions.get('window'); 

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },

  image: {
    width: '110%',
    height: height * 0.45,
    alignSelf: 'center',
    marginTop: 24,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    marginBottom: 32
  },

  textBlock: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 50
  },

  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#111827', // тёмно-графитовый
    lineHeight: 22,
    marginBottom: 12
  },

  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#6B7280',
    lineHeight: 22,
    marginBottom: 30
  },

  button: {
    backgroundColor: '#22C55E', 
    borderRadius: 16,
    width: '100%',
    marginBottom: 0
  },

  buttonContent: {
    height: 54,
  },

  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
