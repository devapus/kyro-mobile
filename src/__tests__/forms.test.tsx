/**
 * React Hook Form + Zod wiring test.
 *
 * There are no auth screens in M0 — the first real form lands in M1 — so
 * this test proves the wiring with a test-only form that never ships: the
 * shared `usernameSchema` from `@kyro/validation` drives a React Hook Form
 * field through `zodResolver`, and invalid input surfaces the schema's
 * message while valid input submits. If the resolver, the schema, or the
 * Controller binding breaks, this is the test that goes red.
 *
 * React Native Testing Library v14 renders and fires events
 * asynchronously: the tests await `render()` and `fireEvent`, and use the
 * queries returned by `render()`, not the imported `screen` object, whose
 * binding does not update under Jest's CommonJS transform.
 */
import { zodResolver } from '@hookform/resolvers/zod';
import { usernameSchema } from '@kyro/validation';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Text, TextInput, View } from 'react-native';
import { z } from 'zod';

interface UsernameValues {
  username: string;
}

/** Test-only probe form. Not exported, not shipped, not a demo screen. */
function UsernameProbeForm({ onValid }: { onValid: (values: UsernameValues) => void }) {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<UsernameValues>({
    defaultValues: { username: '' },
    // The resolver works on object schemas; the shared username rule is
    // used as the field schema, so this still tests the shared rule itself.
    resolver: zodResolver(z.object({ username: usernameSchema })),
  });

  return (
    <View>
      <Controller
        control={control}
        name="username"
        render={({ field: { onChange, value } }) => (
          <TextInput onChangeText={onChange} testID="username-input" value={value} />
        )}
      />
      {errors.username ? <Text testID="username-error">{errors.username.message}</Text> : null}
      {/* handleSubmit returns a DOM-style submit handler; wrap it so the
          Pressable's press event is not passed through as a submit event. */}
      <Pressable onPress={() => void handleSubmit(onValid)()} testID="submit">
        <Text>Submit</Text>
      </Pressable>
    </View>
  );
}

describe('React Hook Form + Zod wiring', () => {
  it('shows the schema error for an invalid username and submits a valid one', async () => {
    const onValid = jest.fn();
    const result = await render(<UsernameProbeForm onValid={onValid} />);

    await fireEvent.changeText(result.getByTestId('username-input'), 'ab');
    await fireEvent.press(result.getByTestId('submit'));

    await waitFor(
      () => {
        expect(result.getByTestId('username-error')).toHaveTextContent(
          'Username must be at least 3 characters',
        );
      },
      { timeout: 5000 },
    );
    expect(onValid).not.toHaveBeenCalled();

    await fireEvent.changeText(result.getByTestId('username-input'), 'kyro_user1');
    await fireEvent.press(result.getByTestId('submit'));

    await waitFor(
      () => {
        expect(onValid).toHaveBeenCalledTimes(1);
      },
      { timeout: 5000 },
    );
    // handleSubmit calls the submit handler as (values, event); the event
    // is undefined here because the press wrapper invokes it directly.
    expect(onValid.mock.calls[0]?.[0]).toEqual({ username: 'kyro_user1' });
  });

  it('rejects a reserved username with the schema message', async () => {
    const onValid = jest.fn();
    const result = await render(<UsernameProbeForm onValid={onValid} />);

    await fireEvent.changeText(result.getByTestId('username-input'), 'admin');
    await fireEvent.press(result.getByTestId('submit'));

    await waitFor(
      () => {
        expect(result.getByTestId('username-error')).toHaveTextContent('This username is reserved');
      },
      { timeout: 5000 },
    );
    expect(onValid).not.toHaveBeenCalled();
  });
});
