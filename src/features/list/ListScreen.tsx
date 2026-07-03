import { FlashList } from "@shopify/flash-list";
import { useCallback } from "react";
import { Box, Text } from "@/src/core/theme";
import type { Post } from "@/src/entities/post";
import { EmptyState, LoadingScreen } from "@/src/shared/components";
import { usePosts } from "./hooks/usePosts";

export function ListScreen() {
  const { data, isLoading, isError, refetch, isRefetching } = usePosts();

  const renderItem = useCallback(
    ({ item }: { item: Post }) => (
      <Box
        backgroundColor="cardBackground"
        borderRadius="m"
        padding="m"
        marginBottom="m"
        borderWidth={1}
        borderColor="border"
      >
        <Text variant="subheader" marginBottom="xs">
          {item.title}
        </Text>
        <Text variant="caption">{item.excerpt}</Text>
      </Box>
    ),
    [],
  );

  if (isLoading) {
    return <LoadingScreen />;
  }
  if (isError) {
    return (
      <EmptyState
        title="Erro ao carregar"
        description="Não foi possível buscar os itens. Tente novamente."
        onRetry={refetch}
      />
    );
  }
  if (!data || data.length === 0) {
    return (
      <EmptyState title="Nada por aqui" description="Nenhum item encontrado." />
    );
  }

  return (
    <Box flex={1} backgroundColor="mainBackground">
      <FlashList
        data={data}
        keyExtractor={(item) => item.id}
        onRefresh={refetch}
        refreshing={isRefetching}
        contentContainerStyle={{ padding: 16 }}
        renderItem={renderItem}
      />
    </Box>
  );
}
