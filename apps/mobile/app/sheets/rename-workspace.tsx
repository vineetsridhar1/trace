import { useState } from "react";
import { Alert, StyleSheet, TextInput, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { RENAME_SESSION_GROUP_MUTATION, useEntityField } from "@trace/client-core";
import { Button, Sheet, Text } from "@/components/design-system";
import { applyOptimisticPatch } from "@/lib/optimisticEntity";
import { getClient } from "@/lib/urql";
import { useTheme } from "@/theme";

export default function RenameWorkspaceScreen() {
  const { groupId } = useLocalSearchParams<{ groupId: string }>();
  const currentName = useEntityField("sessionGroups", groupId ?? "", "name");
  const [draft, setDraft] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const router = useRouter();
  const theme = useTheme();
  const name = (draft ?? currentName ?? "").trim();

  async function save() {
    if (!groupId || !name || pending) return;
    if (name === currentName) {
      router.back();
      return;
    }
    setPending(true);
    const rollback = applyOptimisticPatch("sessionGroups", groupId, { name });
    try {
      const result = await getClient()
        .mutation(RENAME_SESSION_GROUP_MUTATION, { id: groupId, name })
        .toPromise();
      if (result.error) throw result.error;
      router.back();
    } catch (error) {
      rollback();
      Alert.alert(
        "Couldn't rename workspace",
        error instanceof Error ? error.message : "Please try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <Sheet detents={["medium"]}>
      <View style={styles.content}>
        <Text variant="headline">Rename workspace</Text>
        <TextInput
          accessibilityLabel="Workspace name"
          value={draft ?? currentName ?? ""}
          onChangeText={setDraft}
          autoFocus
          selectTextOnFocus
          editable={!pending}
          returnKeyType="done"
          onSubmitEditing={() => void save()}
          style={[
            styles.input,
            {
              color: theme.colors.foreground,
              backgroundColor: theme.colors.surfaceElevated,
              borderRadius: theme.radius.md,
            },
          ]}
        />
        <Button
          title="Save"
          disabled={!name || pending}
          loading={pending}
          onPress={() => void save()}
        />
        <Button title="Cancel" variant="ghost" disabled={pending} onPress={() => router.back()} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16 },
  input: { minHeight: 44, paddingHorizontal: 12, fontSize: 16 },
});
