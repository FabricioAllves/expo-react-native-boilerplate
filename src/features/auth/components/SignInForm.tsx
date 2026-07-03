import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { useAuth } from "@/src/core/auth";
import { Box, Text } from "@/src/core/theme";
import { Button, Input } from "@/src/shared/components";

const schema = z.object({
  email: z.email("E-mail inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

type FormData = z.infer<typeof schema>;

export function SignInForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(data: FormData) {
    setSubmitError(null);
    try {
      await signIn(data);
      router.replace("/(app)/(tabs)/home");
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Falha ao entrar");
    }
  }

  return (
    <Box>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value, ref } }) => (
          <Input
            ref={ref}
            label="E-mail"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            keyboardType="email-address"
            returnKeyType="next"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value, ref } }) => (
          <Input
            ref={ref}
            label="Senha"
            secureTextEntry
            autoComplete="current-password"
            textContentType="password"
            returnKeyType="done"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
          />
        )}
      />
      {submitError ? (
        <Text variant="caption" color="danger" marginBottom="m">
          {submitError}
        </Text>
      ) : null}
      <Button
        label="Entrar"
        onPress={handleSubmit(onSubmit)}
        loading={isSubmitting}
      />
    </Box>
  );
}
