"use client";

import { useEffect, useState } from "react";
import { Box, Button, Card, CardBody, Container, Heading, Stack, Text } from "@chakra-ui/react";
import NavBar from "../components/NavBar";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadUser() {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      setUser(data.user);
    }

    loadUser();
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <Box minH="100vh" bgGradient="linear(to-br, sand.50, sky.50)">
      <NavBar />
      <Container maxW="lg" py={12}>
        <Card bg="white">
          <CardBody>
            <Stack spacing={4}>
              <Heading size="lg">Account</Heading>
              {user ? (
                <Stack spacing={1}>
                  <Text><strong>Name:</strong> {user.name}</Text>
                  <Text><strong>Email:</strong> {user.email}</Text>
                </Stack>
              ) : (
                <Text color="gray.600">Sign in to view your account details.</Text>
              )}
              <Button onClick={handleLogout} variant="outline" borderColor="night.900">
                Sign out
              </Button>
            </Stack>
          </CardBody>
        </Card>
      </Container>
    </Box>
  );
}
