import React, { useState } from 'react';
import { Alert } from 'react-native';
import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';
import { createTarefa } from '../api';

export default function AddTaskScreen({ navigation }) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');

  const salvar = async () => {
    if (!titulo.trim()) return Alert.alert('Atenção', 'Informe um título.');
    try {
      await createTarefa({ titulo, descricao });
      navigation.goBack();
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  };

  return (
    <Root colors={['#0f2027', '#203a43', '#2c5364']}>
      <Container>
        <Input
          placeholder="Título"
          placeholderTextColor="#aaa"
          value={titulo}
          onChangeText={setTitulo}
        />
        <Input
          placeholder="Descrição"
          placeholderTextColor="#aaa"
          value={descricao}
          onChangeText={setDescricao}
          multiline
        />
        <SaveButton onPress={salvar}>
          <SaveText>Salvar</SaveText>
        </SaveButton>
      </Container>
    </Root>
  );
}

// ===== styled =====
const Root = styled(LinearGradient)`
  flex: 1;
`;

const Container = styled.View`
  flex: 1;
  padding: 20px;
`;

const Input = styled.TextInput`
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  color: #fff;
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 14px;
`;

const SaveButton = styled.TouchableOpacity`
  background: #7f5af0;
  padding: 14px;
  border-radius: 12px;
  align-items: center;
  shadow-color: #000;
  shadow-opacity: 0.3;
  shadow-radius: 6px;
  elevation: 5;
`;

const SaveText = styled.Text`
  color: #fff;
  font-weight: 700;
`;
