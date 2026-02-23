<template>
  <UContainer class="grid max-w-lg">
    <UCard>
      <template #header
        ><h2 class="text-xl font-bold">Registration</h2></template
      >
      <UForm
        :state="formState"
        :schema="RegisterValidationSchema"
        @submit.prevent="handleFormSubmit"
      >
        <UFormGroup name="name" label="Name">
          <UInput type="text" v-model="formState.name" placeholder="John" />
        </UFormGroup>
        <UFormGroup name="email" label="Email" class="mt-4">
          <UInput
            type="email"
            v-model="formState.email"
            placeholder="john@gmail.com"
          />
        </UFormGroup>
        <UFormGroup name="password" label="Password" class="mt-4">
          <UInput type="password" v-model="formState.password" />
        </UFormGroup>
        <UFormGroup name="passwordConfirm" label="PasswordConfirm" class="mt-4">
          <UInput type="password" v-model="formState.passwordConfirm" />
        </UFormGroup>
        <UButton type="submit" class="mt-4" color="red">Register</UButton>
      </UForm>
    </UCard>
  </UContainer>
</template>

<script setup lang="ts">
import { RegisterValidationSchema } from "~/schemas/RegisterSchema.ts";
import type { FormSubmitEvent } from "@nuxt/ui/dist/runtime/types";
import { z } from "zod";

const formState = reactive({
  email: undefined,
  name: undefined,
  password: undefined,
  passwordConfirm: undefined,
});

const handleFormSubmit = (
  event: FormSubmitEvent<z.output<typeof RegisterValidationSchema>>
) => {
  console.log(event.data);
};
</script>
