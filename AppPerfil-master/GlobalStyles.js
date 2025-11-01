import { StyleSheet } from 'react-native';

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0A0A0A', // fundo preto
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#C084FC', // roxo vibrante
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: '#A855F7', // sombra roxa
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
  },
  card: {
    backgroundColor: '#1A1A1A', // card preto escuro
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#A855F7', // borda roxa neon
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#C084FC', // roxo claro
    marginBottom: 5,
  },
  text: {
    fontSize: 16,
    color: '#E0E0E0', // texto claro
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#1F1F1F', // fundo escuro para os campos
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#A855F7', // contorno roxo
  },
  button: {
    backgroundColor: '#A855F7', // roxo vibrante
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#C084FC', // borda roxa clara
    shadowColor: '#C084FC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#A855F7',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#1F1F1F', // fundo escuro
    color: '#E0E0E0', // texto claro
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1A1A1A', // fundo escuro
    padding: 25,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#A855F7', // contorno roxo
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#C084FC',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cancelButton: {
    backgroundColor: '#A855F7',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#C084FC',
  },
  saveButton: {
    backgroundColor: '#C084FC',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
    borderWidth: 2,
    borderColor: '#A855F7',
  },
});

export const colors = {
  primary: '#A855F7',
  secondary: '#1A1A1A',
  success: '#27ae60',
  danger: '#e74c3c',
  light: '#E0E0E0',
  dark: '#0A0A0A',
};
