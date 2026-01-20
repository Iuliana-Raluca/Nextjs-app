"use client";

import { Box, Button, Card, CardBody, Container, Grid, Heading, HStack, Stack, Text } from "@chakra-ui/react";
import NavBar from "../components/NavBar";
import NextLink from "next/link";

const steps = [
  {
    title: "Data profiling",
    body: "Clean and enrich app store, review, and pricing datasets."
  },
  {
    title: "Feature engineering",
    body: "Build retention, velocity, and sentiment signals."
  },
  {
    title: "Model training",
    body: "Evaluate classifiers and regressors; select best metrics."
  },
  {
    title: "Forecast scoring",
    body: "Deploy the model and score new project inputs."
  }
];

export default function MethodologyPage() {
  return (
    <Box minH="100vh" bgGradient="linear(to-br, sand.50, mint.50)" pb={16}>
      <NavBar />
      <Container maxW="6xl" py={10}>
        <Grid templateColumns={{ base: "1fr", lg: "1.1fr 0.9fr" }} gap={10} alignItems="center">
          <Stack spacing={5}>
            <Text textTransform="uppercase" letterSpacing="0.35em" fontSize="xs" color="gray.500">
              Model Blueprint
            </Text>
            <Heading size="xl">How the prediction works</Heading>
            <Text fontSize="lg" color="gray.600">
              Replace the heuristic with your data mining pipeline. This section communicates the steps you will run.
            </Text>
            <Stack direction={{ base: "column", sm: "row" }} spacing={4}>
              <Button as={NextLink} href="/" colorScheme="orange" bg="coral.400" _hover={{ bg: "coral.500" }}>
                Launch predictor
              </Button>
              <Button as={NextLink} href="/insights" variant="outline" borderColor="night.900">
                Insights
              </Button>
            </Stack>
          </Stack>
          <Card bg="white">
            <CardBody>
              <Stack spacing={5}>
                {steps.map((step, index) => (
                  <HStack key={step.title} align="flex-start" spacing={4}>
                    <Box
                      w="40px"
                      h="40px"
                      borderRadius="14px"
                      bg="mint.500"
                      color="white"
                      display="grid"
                      placeItems="center"
                      fontWeight="700"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Box>
                    <Box>
                      <Heading size="sm" mb={1}>{step.title}</Heading>
                      <Text color="gray.600">{step.body}</Text>
                    </Box>
                  </HStack>
                ))}
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      </Container>
    </Box>
  );
}
