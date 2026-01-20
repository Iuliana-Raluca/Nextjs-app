"use client";

import { useState } from "react";
import { Box, Button, Card, CardBody, Container, FormControl, FormLabel, Heading, Input, Stack, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import NextLink from "next/link";
import NavBar from "../components/NavBar";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    if ((payload.password || "").length < 6) {
      setLoading(false);
      setError("Password must be at least 6 characters.");
      return;
    }

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Registration failed.");
      return;
    }

    router.push("/account");
  }

  return (
    <Box minH="100vh" bgGradient="linear(to-br, sand.50, sky.50, mint.50)">
      <NavBar />
      <Container maxW="lg" py={12}>
        <Card bg="white">
          <CardBody>
            <Stack spacing={5}>
              <Heading size="lg">Create your account</Heading>
              <Text color="gray.600">Start tracking your app ideas with personalized forecasts.</Text>
              <form onSubmit={handleSubmit}>
                <Stack spacing={4}>
                  <FormControl isRequired>
                    <FormLabel>Name</FormLabel>
                    <Input name="name" placeholder="Alex Morgan" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Email</FormLabel>
                    <Input name="email" type="email" placeholder="you@example.com" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Password</FormLabel>
                    <Input name="password" type="password" placeholder="At least 6 characters" />
                  </FormControl>
                  {error ? <Text color="red.500">{error}</Text> : null}
                  <Button type="submit" colorScheme="orange" bg="coral.400" _hover={{ bg: "coral.500" }} isLoading={loading}>
                    Create account
                  </Button>
                </Stack>
              </form>
              <Text fontSize="sm" color="gray.600">
                Already have an account? <Button as={NextLink} href="/login" variant="link">Sign in</Button>
              </Text>
            </Stack>
          </CardBody>
        </Card>
      </Container>
    </Box>
  );
}
