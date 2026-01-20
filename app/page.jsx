"use client";

import {
  Box,
  Button,
  Card,
  CardBody,
  Container,
  Divider,
  FormControl,
  FormLabel,
  Grid,
  Heading,
  Input,
  Select,
  SimpleGrid,
  Stack,
  Text
} from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import NextLink from "next/link";

export default function HomePage() {
  return (
    <Box minH="100vh">
      <Box bgGradient="linear(to-br, sand.50, sky.50, mint.50)" pb={16}>
        <NavBar />
        <Container maxW="6xl" py={10}>
          <Grid templateColumns={{ base: "1fr", lg: "1.1fr 0.9fr" }} gap={10} alignItems="center">
            <Stack spacing={6}>
              <Text textTransform="uppercase" letterSpacing="0.35em" fontSize="xs" color="gray.500">
                Portfolio Forecast Lab
              </Text>
              <Heading size="2xl">Predict app success with signal-driven insight.</Heading>
              <Text fontSize="lg" color="gray.600">
                Combine market signals, competitive benchmarks, and product details to estimate launch performance.
              </Text>
              <Stack direction={{ base: "column", sm: "row" }} spacing={4}>
                <Button colorScheme="orange" bg="coral.400" _hover={{ bg: "coral.500" }}>
                  Run a prediction
                </Button>
                <Button as={NextLink} href="/insights" variant="outline" borderColor="night.900">
                  Explore insights
                </Button>
              </Stack>
              <SimpleGrid columns={{ base: 2, md: 3 }} spacing={6} pt={4}>
                <Box>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.3em" color="gray.500">
                    Signals
                  </Text>
                  <Text fontSize="2xl" fontWeight="700">18+</Text>
                </Box>
                <Box>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.3em" color="gray.500">
                    Benchmarks
                  </Text>
                  <Text fontSize="2xl" fontWeight="700">2,400</Text>
                </Box>
                <Box>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.3em" color="gray.500">
                    Status
                  </Text>
                  <Text fontSize="2xl" fontWeight="700">Pilot</Text>
                </Box>
              </SimpleGrid>
            </Stack>

            <Card bg="rgba(255,255,255,0.8)" backdropFilter="blur(12px)">
              <CardBody>
                <Heading size="md" mb={4}>Project input</Heading>
                <Stack spacing={4}>
                  <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
                    <FormControl>
                      <FormLabel>App name</FormLabel>
                      <Input placeholder="NovaFlow" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Category</FormLabel>
                      <Select defaultValue="productivity">
                        <option value="productivity">Productivity</option>
                        <option value="finance">Finance</option>
                        <option value="health">Health</option>
                        <option value="education">Education</option>
                      </Select>
                    </FormControl>
                    <FormControl>
                      <FormLabel>Platform</FormLabel>
                      <Input placeholder="iOS, Android, Web" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Price (USD)</FormLabel>
                      <Input type="number" placeholder="0" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Target rating</FormLabel>
                      <Input type="number" placeholder="4.3" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Projected reviews</FormLabel>
                      <Input type="number" placeholder="1200" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Projected downloads</FormLabel>
                      <Input type="number" placeholder="80000" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Update cadence (days)</FormLabel>
                      <Input type="number" placeholder="14" />
                    </FormControl>
                  </Grid>
                  <Button colorScheme="orange" bg="coral.400" _hover={{ bg: "coral.500" }} size="lg">
                    Predict success
                  </Button>
                  <Text fontSize="sm" color="gray.500">
                    Placeholder form. Connect your data mining model to return live predictions.
                  </Text>
                </Stack>
              </CardBody>
            </Card>
          </Grid>
        </Container>
      </Box>

      <Box py={16} bg="white">
        <Container maxW="6xl">
          <Grid templateColumns={{ base: "1fr", lg: "0.4fr 0.6fr" }} gap={10} alignItems="center">
            <Stack spacing={3}>
              <Heading size="lg">What this platform delivers</Heading>
              <Text color="gray.600">
                A structured workspace to defend product decisions with data-backed evidence.
              </Text>
            </Stack>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
              {[
                {
                  title: "Competitive fingerprint",
                  body: "Cluster similar apps and surface their success drivers instantly."
                },
                {
                  title: "Launch readiness score",
                  body: "Blend review volume, pricing, and cadence signals into one decision score."
                },
                {
                  title: "Scenario planning",
                  body: "Stress test a new idea with what-if variations before investing."
                },
                {
                  title: "Stakeholder briefing",
                  body: "Export shareable summaries for product and funding conversations."
                }
              ].map((item) => (
                <Card key={item.title} bg="white" border="1px solid" borderColor="gray.100">
                  <CardBody>
                    <Heading size="sm" mb={2}>{item.title}</Heading>
                    <Text color="gray.600">{item.body}</Text>
                  </CardBody>
                </Card>
              ))}
            </SimpleGrid>
          </Grid>
        </Container>
      </Box>

      <Box py={10} bg="sand.100">
        <Container maxW="6xl">
          <Stack spacing={3}>
            <Heading size="md">Ready for more?</Heading>
            <Text color="gray.600">Dive into market signals and the full scoring methodology.</Text>
            <Stack direction={{ base: "column", sm: "row" }} spacing={4}>
              <Button as={NextLink} href="/insights" variant="outline" borderColor="night.900">
                View insights
              </Button>
              <Button as={NextLink} href="/methodology" colorScheme="orange" bg="coral.400" _hover={{ bg: "coral.500" }}>
                Methodology
              </Button>
            </Stack>
          </Stack>
          <Divider mt={10} />
          <Text pt={4} fontSize="sm" color="gray.500">
            Prediction of application success through data mining.
          </Text>
        </Container>
      </Box>
    </Box>
  );
}
