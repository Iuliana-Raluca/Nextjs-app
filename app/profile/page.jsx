"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Container,
  Divider,
  Grid,
  Heading,
  HStack,
  Progress,
  SimpleGrid,
  Stack,
  Text
} from "@chakra-ui/react";
import NavBar from "../components/NavBar";

const mockStats = [
  { label: "Predictions run", value: 42 },
  { label: "Scenarios saved", value: 9 },
  { label: "Success avg", value: "68%" }
];

const mockSignals = [
  { label: "Market fit", score: 78 },
  { label: "Retention signal", score: 62 },
  { label: "Pricing strength", score: 71 },
  { label: "Update cadence", score: 84 }
];

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadUser() {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      setUser(data.user);
    }

    loadUser();
  }, []);

  const initials = useMemo(() => {
    if (!user?.name) return "LS";
    return user.name
      .split(" ")
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }, [user]);

  return (
    <Box minH="100vh" bgGradient="linear(to-br, sand.50, sky.50)">
      <NavBar />
      <Container maxW="6xl" py={12}>
        <Grid templateColumns={{ base: "1fr", lg: "0.35fr 0.65fr" }} gap={8}>
          <Card bg="white">
            <CardBody>
              <Stack spacing={5} align="center">
                <Avatar size="xl" name={user?.name || "LaunchSignal"} bg="coral.400" color="white">
                  {initials}
                </Avatar>
                <Stack spacing={1} textAlign="center">
                  <Heading size="md">{user?.name || "LaunchSignal User"}</Heading>
                  <Text color="gray.600">{user?.email || "Sign in to personalize your profile"}</Text>
                  <Badge colorScheme="green" alignSelf="center">Active</Badge>
                </Stack>
                <Button variant="outline" borderColor="night.900">
                  Edit profile
                </Button>
              </Stack>
            </CardBody>
          </Card>

          <Stack spacing={6}>
            <Card bg="white">
              <CardBody>
                <Stack spacing={3}>
                  <Heading size="md">Overview</Heading>
                  <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                    {mockStats.map((stat) => (
                      <Box key={stat.label} p={4} borderRadius="16px" bg="sand.50">
                        <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.2em" color="gray.500">
                          {stat.label}
                        </Text>
                        <Text fontSize="2xl" fontWeight="700">{stat.value}</Text>
                      </Box>
                    ))}
                  </SimpleGrid>
                </Stack>
              </CardBody>
            </Card>

            <Card bg="white">
              <CardBody>
                <Stack spacing={4}>
                  <HStack justify="space-between">
                    <Heading size="md">Signal health</Heading>
                    <Button size="sm" variant="ghost">View report</Button>
                  </HStack>
                  <Stack spacing={3}>
                    {mockSignals.map((signal) => (
                      <Box key={signal.label}>
                        <HStack justify="space-between" mb={1}>
                          <Text fontWeight="600">{signal.label}</Text>
                          <Text color="gray.600">{signal.score}%</Text>
                        </HStack>
                        <Progress value={signal.score} colorScheme="teal" borderRadius="full" />
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              </CardBody>
            </Card>

            <Card bg="white">
              <CardBody>
                <Stack spacing={3}>
                  <Heading size="md">Recent activity</Heading>
                  <Divider />
                  <Stack spacing={3}>
                    <HStack justify="space-between">
                      <Text>NovaFlow v2 prediction</Text>
                      <Text color="gray.500">2h ago</Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text>Market scan: Finance tools</Text>
                      <Text color="gray.500">1 day ago</Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text>Scenario saved: Premium tier</Text>
                      <Text color="gray.500">3 days ago</Text>
                    </HStack>
                  </Stack>
                </Stack>
              </CardBody>
            </Card>
          </Stack>
        </Grid>
      </Container>
    </Box>
  );
}
