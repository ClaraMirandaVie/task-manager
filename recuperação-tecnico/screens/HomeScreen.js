import React, { useEffect, useState } from 'react';
import { FlatList, ActivityIndicator, Alert, Animated } from 'react-native';
import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';
import { getTarefas, updateTarefa, deleteTarefa } from '../api';

export default function HomeScreen({ navigation }) {
  const [tarefas, setTarefas] = useState([]);
  const [loading, setLoading] = useState(true);
  const scaleAnim = new Animated.Value(1);

  const carregar = async () => {
    setLoading(true);
    try {
      const data = await getTarefas();
      setTarefas(Array.isArray(data) ? data : []);
    } catch (e) {
      Alert.alert('Erro', e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', carregar);
    return unsubscribe;
  }, [navigation]);

  const animateButton = (toValue) => {
    Animated.spring(scaleAnim, {
      toValue,
      useNativeDriver: true,
      friction: 3,
    }).start();
  };

  const toggleConcluida = async (item) => {
    try {
      await updateTarefa(item.id, { ...item, concluida: !item.concluida });
      await carregar();
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  };

  const remover = async (id) => {
    try {
      await deleteTarefa(id);
      setTarefas((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  };

  return (
    <Root colors={['#0f2027', '#203a43', '#2c5364']}>
      {loading ? (
        <ActivityIndicator size="large" color="#7f5af0" />
      ) : (
        <FlatList
          data={tarefas}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TaskCard onPress={() => toggleConcluida(item)} $done={!!item.concluida}>
              <TaskTitle $done={!!item.concluida}>{item.titulo}</TaskTitle>
              {item.descricao ? <TaskDesc>{item.descricao}</TaskDesc> : null}
              <TaskActions>
                <ActionButton onPress={() => toggleConcluida(item)}>
                  <ActionText>{item.concluida ? 'Desmarcar' : 'Concluir'}</ActionText>
                </ActionButton>
                <DeleteButton onPress={() => remover(item.id)}>
                  <ActionText>Excluir</ActionText>
                </DeleteButton>
              </TaskActions>
            </TaskCard>
          )}
          ListEmptyComponent={<EmptyText>🌙 Nenhuma tarefa ainda.</EmptyText>}
          contentContainerStyle={{ padding: 20, paddingBottom: 80 }}
        />
      )}

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <AddButton
          onPressIn={() => animateButton(0.9)}
          onPressOut={() => animateButton(1)}
          onPress={() => navigation.navigate('AddTask')}
        >
          <AddText>+</AddText>
        </AddButton>
      </Animated.View>
    </Root>
  );
}

<TaskCard onPress={() => navigation.navigate('TaskDetail', { id: item.id })} $done={!!item.concluida}>
  <TaskTitle $done={!!item.concluida}>{item.titulo}</TaskTitle>
</TaskCard>

// ===== styled =====
const Root = styled(LinearGradient)`
  flex: 1;
`;

const TaskCard = styled.TouchableOpacity`
  margin-bottom: 12px;
  padding: 16px;
  background: rgba(255,255,255,0.08);
  border-radius: 16px;
  border: 1px solid ${({ $done }) => ($done ? '#2ec4b6' : 'rgba(255,255,255,0.12)')};
`;

const TaskTitle = styled.Text`
  font-size: 17px;
  font-weight: 700;
  color: ${({ $done }) => ($done ? '#2ec4b6' : '#fff')};
  text-decoration-line: ${({ $done }) => ($done ? 'line-through' : 'none')};
`;

const TaskDesc = styled.Text`
  margin-top: 6px;
  color: #cfd9df;
`;

const TaskActions = styled.View`
  margin-top: 10px;
  flex-direction: row;
  gap: 8px;
`;

const ActionButton = styled.TouchableOpacity`
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(255,255,255,0.1);
`;

const DeleteButton = styled(ActionButton)`
  background: #ef476f;
`;

const ActionText = styled.Text`
  color: #fff;
  font-weight: 600;
`;

const EmptyText = styled.Text`
  text-align: center;
  margin-top: 20px;
  color: #cfd9df;
`;

const AddButton = styled.TouchableOpacity`
  position: absolute;
  bottom: 24px;
  right: 24px;
  width: 64px;
  height: 64px;
  border-radius: 32px;
  background: #7f5af0;
  align-items: center;
  justify-content: center;
  shadow-color: #000;
  shadow-opacity: 0.3;
  shadow-radius: 8px;
  elevation: 6;
`;

const AddText = styled.Text`
  font-size: 32px;
  color: #fff;
  font-weight: bold;
`;
