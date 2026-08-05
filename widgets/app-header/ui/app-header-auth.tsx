"use client";

import { HeaderAuth } from "@/features/auth";

import { UserMenu } from "./user-menu";

type AppHeaderAuthUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

type AppHeaderAuthProps = {
  user: AppHeaderAuthUser | null;
};

export function AppHeaderAuth({ user }: AppHeaderAuthProps) {
  if (user) {
    return (
      <UserMenu name={user.name} email={user.email} image={user.image} />
    );
  }

  return <HeaderAuth />;
}
