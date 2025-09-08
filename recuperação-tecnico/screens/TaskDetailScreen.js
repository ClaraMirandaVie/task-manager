import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';
import { getTarefas, updateTarefa, deleteTarefa } from '../api';

export default function TaskDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [task, setTask] = useState(null);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');

  const carregar = async () => {
    try {
      const data = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/tarefas/${id}`).then(r => r.json());
      setTask(data);
      setTitulo(data.titulo);
      setDescricao(data.descricao || '');
    } catch (e) {
      Alert.alert('Erro', 'Falha ao carregar tarefa');
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  const salvar = async () => {
    try {
      await updateTarefa(id, { ...task, titulo, descricao });
      navigation.goBack();
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  };

  const remover = async () => {
    Alert.alert('Confirmar', 'Excluir esta tarefa?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTarefa(id);
            navigation.navigate('Home');
          } catch (e) {
            Alert.alert('Erro', e.message);
          }
        }
      }
    ]);
  };

  if (!task) return null;

  return (
    <Root colors={['#0f2027', '#203a43', '#2c5364']}>
      <Container>
        <Input value={titulo} onChangeText={setTitulo} placeholder="Título" placeholderTextColor="#aaa" />
        <Input
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Descrição"
          placeholderTextColor="#aaa"
          multiline
        />

        <SaveButton onPress={salvar}>
          <SaveText>Salvar Alterações</SaveText>
        </SaveButton>

        <DeleteButton onPress={remover}>
          <DeleteText>Excluir</DeleteText>
        </DeleteButton>
      </Container>
    </Root>
  );
}


const Root = styled(LinearGradient)`flex: 1;`;
const Container = styled.View`flex: 1; padding: 20px;`;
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
  margin-bottom: 10px;
`;
const SaveText = styled.Text`color: #fff; font-weight: 700;`;
const DeleteButton = styled.TouchableOpacity`
  background: #ef476f;
  padding: 14px;
  border-radius: 12px;
  align-items: center;
`;
const DeleteText = styled.Text`color: #fff; font-weight: 700;`;
