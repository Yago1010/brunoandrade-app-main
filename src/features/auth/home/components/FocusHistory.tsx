import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import type { Timestamp } from "firebase/firestore";

interface IFocusSession {
  id: string;
  duration: number;
  completed: boolean;
  startedAt: Timestamp;
  endedAt?: Timestamp;
}

interface IFocusHistoryProps {
  sessions: IFocusSession[];
  onSessionPress?: (session: IFocusSession) => void;
}

export const FocusHistory: React.FC<IFocusHistoryProps> = ({
  sessions,
  onSessionPress,
}) => {
  const formatDate = (timestamp: Timestamp): string => {
    const date = timestamp.toDate();
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();

    if (isToday) {
      return `Hoje às ${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;
    }

    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const calculateActualTime = (session: IFocusSession): number => {
    if (!session.endedAt) return 0;

    const start = session.startedAt.toMillis();
    const end = session.endedAt.toMillis();
    const diffInSeconds = Math.floor((end - start) / 1000);

    return diffInSeconds;
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  const calculateEfficiency = (session: IFocusSession): number => {
    const actualTimeInSeconds = calculateActualTime(session);
    const plannedTimeInSeconds = session.duration * 60;

    if (plannedTimeInSeconds === 0) return 0;

    const efficiency = (actualTimeInSeconds / plannedTimeInSeconds) * 100;
    return Math.min(100, Math.round(efficiency));
  };

  const renderItem = ({ item }: { item: IFocusSession }) => {
    const actualTimeInSeconds = calculateActualTime(item);
    const efficiency = calculateEfficiency(item);

    return (
      <TouchableOpacity
        style={styles.sessionItem}
        onPress={() => onSessionPress?.(item)}
      >
        <View style={styles.sessionInfo}>
          <View style={styles.timeContainer}>
            <Text style={styles.sessionDuration}>
              {formatTime(actualTimeInSeconds)} / {item.duration}:00
            </Text>
            <View style={styles.efficiencyBadge}>
              <Text style={styles.efficiencyText}>{efficiency}%</Text>
            </View>
          </View>
          <Text style={styles.sessionDate}>{formatDate(item.startedAt)}</Text>
        </View>
        <View
          style={[
            styles.sessionStatus,
            item.completed ? styles.statusCompleted : styles.statusAbandoned,
          ]}
        >
          <Text style={styles.statusText}>
            {item.completed ? "✓ Completo" : "✕ Abandonado"}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (sessions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Histórico de Foco</Text>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhuma sessão ainda</Text>
          <Text style={styles.emptySubtext}>
            Inicie sua primeira sessão de foco!
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico de Foco</Text>
      <Text style={styles.subtitle}>
        Tempo real (min:seg) / Tempo planejado • Eficiência
      </Text>
      <FlatList
        data={sessions}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 1,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: "#666666",
    marginBottom: 12,
  },
  sessionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#2A2A2A",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  sessionInfo: {
    flex: 1,
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  sessionDuration: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginRight: 8,
  },
  efficiencyBadge: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  efficiencyText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  sessionDate: {
    fontSize: 12,
    color: "#999999",
  },
  sessionStatus: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusCompleted: {
    backgroundColor: "#34C759",
  },
  statusAbandoned: {
    backgroundColor: "#FF3B30",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666666",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#444444",
  },
});

