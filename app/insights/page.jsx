"use client";

import { Box, Button, Card, CardBody, Container, Grid, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import NavBar from "../components/NavBar";
import NextLink from "next/link";

export default function InsightsPage() {
  return (
    <Box minH="100vh" bgGradient="linear(to-br, sand.50, sky.50)" pb={16}>
      <NavBar />
      <Container maxW="6xl" py={10}>
        <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={10} alignItems="center">
          <Stack spacing={5}>
            <Text textTransform="uppercase" letterSpacing="0.35em" fontSize="xs" color="gray.500">
              Market Radar
            </Text>
            <Heading size="xl">Insights dashboard</Heading>
            <Text fontSize="lg" color="gray.600">
              Track category momentum, pricing pressure, and retention indicators to shape the next release.
            </Text>
            <Stack direction={{ base: "column", sm: "row" }} spacing={4}>
              <Button as={NextLink} href="/" colorScheme="orange" bg="coral.400" _hover={{ bg: "coral.500" }}>
                Back to prediction
              </Button>
              <Button as={NextLink} href="/methodology" variant="outline" borderColor="night.900">
                Methodology
              </Button>
            </Stack>
          </Stack>
          <Card bg="white">
            <CardBody>
              <Stack spacing={6}>
                {[
                  {
                    label: "Category growth",
                    value: "+14.2%",
                    note: "Top-performing cohort: productivity tools with weekly updates."
                  },
                  {
                    label: "Pricing sweet spot",
                    value: "$3.99",
                    note: "Freemium with premium tier shows higher retention."
                  },
                  {
                    label: "Review velocity",
                    value: "2.6x",
                    note: "Rapid review growth correlates with top 15% performers."
                  }
                ].map((item) => (
                  <Box key={item.label}>
                    <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.25em" color="gray.500">
                      {item.label}
                    </Text>
                    <Text fontSize="2xl" fontWeight="700">{item.value}</Text>
                    <Text color="gray.600">{item.note}</Text>
                  </Box>
                ))}
              </Stack>
            </CardBody>
          </Card>
        </Grid>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mt={12}>
          {[
            {
              label: "Retention tier",
              value: "High",
              note: "Long-tail engagement driven by weekly feature drops."
            },
            {
              label: "Competitive density",
              value: "Moderate",
              note: "Opportunities exist in cross-platform collaboration tools."
            },
            {
              label: "Feature gap",
              value: "Onboarding",
              note: "Simplified onboarding delivers a +9% lift in ratings."
            }
          ].map((item) => (
            <Card key={item.label} bg="white">
              <CardBody>
                <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.25em" color="gray.500">
                  {item.label}
                </Text>
                <Text fontSize="2xl" fontWeight="700">{item.value}</Text>
                <Text color="gray.600">{item.note}</Text>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
