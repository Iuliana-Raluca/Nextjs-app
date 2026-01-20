"use client";

import NextLink from "next/link";
import { Box, Button, Container, Flex, HStack, Text } from "@chakra-ui/react";

export default function NavBar() {
  return (
    <Box as="nav" py={6}>
      <Container maxW="6xl">
        <Flex align="center" justify="space-between">
          <HStack spacing={3}>
            <Box w="10px" h="10px" borderRadius="full" bg="coral.400" />
            <Text fontFamily="var(--font-display)" fontSize="lg" fontWeight="700">
              LaunchSignal
            </Text>
          </HStack>
          <HStack spacing={3} display={{ base: "none", md: "flex" }}>
            <Button as={NextLink} href="/" variant="ghost">
              Predict
            </Button>
            <Button as={NextLink} href="/insights" variant="ghost">
              Insights
            </Button>
            <Button as={NextLink} href="/methodology" variant="ghost">
              Methodology
            </Button>
            <Button as={NextLink} href="/account" variant="ghost">
              Account
            </Button>
            <Button as={NextLink} href="/profile" variant="ghost">
              Profile
            </Button>
            <Button as={NextLink} href="/login" variant="outline" borderColor="night.900">
              Sign in
            </Button>
            <Button as={NextLink} href="/register" colorScheme="orange" bg="coral.400" _hover={{ bg: "coral.500" }}>
              Create account
            </Button>
          </HStack>
        </Flex>
        <HStack spacing={2} mt={4} display={{ base: "flex", md: "none" }} flexWrap="wrap">
          <Button size="sm" as={NextLink} href="/" variant="ghost">
            Predict
          </Button>
          <Button size="sm" as={NextLink} href="/insights" variant="ghost">
            Insights
          </Button>
          <Button size="sm" as={NextLink} href="/methodology" variant="ghost">
            Methodology
          </Button>
          <Button size="sm" as={NextLink} href="/profile" variant="ghost">
            Profile
          </Button>
          <Button size="sm" as={NextLink} href="/login" variant="outline" borderColor="night.900">
            Sign in
          </Button>
        </HStack>
      </Container>
    </Box>
  );
}
