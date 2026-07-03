import { Box, Text } from "@/src/core/theme";
import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function EmptyState({
  title,
  description,
  onRetry,
  retryLabel = "Tentar novamente",
}: EmptyStateProps) {
  return (
    <Box
      flex={1}
      alignItems="center"
      justifyContent="center"
      padding="l"
      backgroundColor="mainBackground"
    >
      <Text variant="subheader" marginBottom="s">
        {title}
      </Text>
      {description ? (
        <Text variant="caption" textAlign="center" marginBottom="l">
          {description}
        </Text>
      ) : null}
      {onRetry ? (
        <Button label={retryLabel} variant="outline" onPress={onRetry} />
      ) : null}
    </Box>
  );
}
