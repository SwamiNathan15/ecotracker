import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import CountUp from "react-countup";
import { motion } from "framer-motion";

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

import Co2LineChart from "../components/Co2LineChart";
import CategoryPieChart from "../components/CategoryPieChart";

import {
  Box,
  Button,
  Heading,
  Text,
  VStack,
  HStack,
  Progress,
  SimpleGrid,
  Badge,
  Avatar,
  Spacer,
  Container,
} from "@chakra-ui/react";

function Dashboard() {
  const { user } = useAuth();

  const [score, setScore] = useState(0);
  const [co2Total, setCo2Total] = useState(0);
  const [actions, setActions] = useState([]);
  const [goal] = useState(100);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(
      collection(db, "users", user.uid, "actions"),
      (snapshot) => {
        let totalPoints = 0;
        let totalCo2 = 0;
        let actionList = [];

        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          totalPoints += Number(data.points) || 0;
          totalCo2 += Number(data.co2) || 0;
          actionList.push({ id: docSnap.id, ...data });
        });

        setActions(actionList);
        setScore(totalPoints);
        setCo2Total(totalCo2);
      },
    );

    return () => unsubscribe();
  }, [user]);

  const addAction = async (action, points, co2) => {
    if (!user) return;

    await addDoc(collection(db, "users", user.uid, "actions"), {
      action,
      points,
      co2,
      time: new Date().toISOString(),
    });
  };

  const deleteAction = async (id) => {
    if (!user) return;
    await deleteDoc(doc(db, "users", user.uid, "actions", id));
  };

  const co2Saved = co2Total.toFixed(2);

  // ===== Chart Data =====
  const lineChartData = actions.map((a) => ({
    date: new Date(a.time).toLocaleDateString(),
    co2: Number(a.co2),
  }));

  const categoryMap = {};
  actions.forEach((a) => {
    categoryMap[a.action] = (categoryMap[a.action] || 0) + Number(a.co2);
  });

  const pieChartData = Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <Box minH="100vh" bgGradient="radial(circle at 20% 20%, #0f172a, #020617)">
      {/* ===== TOP NAVBAR ===== */}
      <Box
        position="sticky"
        top="0"
        zIndex="100"
        backdropFilter="blur(12px)"
        bg="rgba(15,23,42,0.7)"
        borderBottom="1px solid rgba(255,255,255,0.08)"
        px={8}
        py={4}
      >
        <HStack>
          <Heading size="sm" color="white">
            🌍 Eco Tracker
          </Heading>
          <Spacer />

          <HStack spacing={4}>
            <Text color="gray.400" fontSize="sm">
              {user?.email}
            </Text>
            <Avatar size="sm" name={user?.email} />

            <Button size="sm" colorScheme="red" onClick={() => signOut(auth)}>
              Logout
            </Button>
          </HStack>
        </HStack>
      </Box>

      {/* ===== MAIN CONTENT ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* HERO CARD */}
        <Box
          p={10}
          borderRadius="3xl"
          bgGradient="linear(to-r, green.400, teal.400)"
          boxShadow="0 20px 40px rgba(0,0,0,0.4)"
          color="white"
          mb={8}
        >
          <Heading size="lg">EcoTracker</Heading>
          <Text opacity={0.9}>Track • Improve • Impact</Text>

          <HStack mt={6} spacing={10}>
            <Box>
              <Text fontSize="sm">Score</Text>
              <Heading
                size="xl"
                _hover={{ textShadow: "0 0 15px rgba(34,197,94,0.7)" }}
              >
                <CountUp end={score} duration={1.2} />
              </Heading>
            </Box>

            <Box>
              <Text fontSize="sm">CO₂ Saved</Text>
              <Heading
                size="xl"
                _hover={{ textShadow: "0 0 15px rgba(34,197,94,0.7)" }}
              >
                <CountUp
                  end={parseFloat(co2Saved)}
                  decimals={2}
                  duration={1.2}
                />{" "}
                kg
              </Heading>
            </Box>

            <Box>
              <Text fontSize="sm">Level</Text>
              <Badge
                fontSize="lg"
                px={4}
                py={2}
                borderRadius="full"
                bg="whiteAlpha.300"
              >
                {score < 50
                  ? "Starter"
                  : score < 150
                    ? "Eco Friendly"
                    : "Champion"}
              </Badge>
            </Box>
          </HStack>
        </Box>

        {/* GOAL */}
        <Box
          p={6}
          borderRadius="2xl"
          bg="rgba(15,23,42,0.55)"
          backdropFilter="blur(16px)"
          border="1px solid rgba(255,255,255,0.06)"
          backdropFilter="blur(14px)"
          border="1px solid rgba(255,255,255,0.08)"
          boxShadow="0 10px 30px rgba(0,0,0,0.4)"
          mb={8}
        >
          <Heading size="sm" mb={2} color="white">
            🎯 CO₂ Goal
          </Heading>

          <Text color="gray.400" mb={2}>
            {co2Saved} / {goal} kg
          </Text>

          <Progress
            value={(co2Total / goal) * 100}
            borderRadius="full"
            colorScheme="green"
          />
        </Box>

        {/* CHARTS */}
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} mb={8}>
          <Box
            p={6}
            borderRadius="2xl"
            bg="rgba(15,23,42,0.6)"
            backdropFilter="blur(14px)"
            border="1px solid rgba(255,255,255,0.08)"
            boxShadow="0 10px 30px rgba(0,0,0,0.4)"
          >
            <Heading size="sm" mb={4} color="white">
              📈 CO₂ Trend
            </Heading>
            <Co2LineChart data={lineChartData} />
          </Box>

          <Box
            p={6}
            borderRadius="2xl"
            bg="rgba(15,23,42,0.55)"
            backdropFilter="blur(16px)"
            border="1px solid rgba(255,255,255,0.06)"
            boxShadow="0 10px 30px rgba(0,0,0,0.4)"
          >
            <Heading size="sm" mb={4} color="white">
              🥧 Impact Breakdown
            </Heading>
            <CategoryPieChart data={pieChartData} />
          </Box>
        </SimpleGrid>

        {/* ACTION BUTTONS */}
        <Box
          p={6}
          borderRadius="2xl"
          bg="rgba(15,23,42,0.6)"
          backdropFilter="blur(14px)"
          border="1px solid rgba(255,255,255,0.08)"
          boxShadow="0 10px 30px rgba(0,0,0,0.4)"
        >
          <Heading size="sm" mb={4} color="white">
            ⚡ Log Eco Action
          </Heading>

          <HStack spacing={4} wrap="wrap">
            <Button
              colorScheme="green"
              _hover={{ boxShadow: "0 0 20px rgba(34,197,94,0.6)" }}
              onClick={() => addAction("Recycle Waste", 4, 0.75)}
            >
              ♻ Recycle Waste
            </Button>

            <Button
              colorScheme="green"
              _hover={{ boxShadow: "0 0 20px rgba(34,197,94,0.6)" }}
              onClick={() => addAction("Public Transport", 5, 0.21)}
            >
              🚌 Public Transport
            </Button>

            <Button
              colorScheme="green"
              _hover={{ boxShadow: "0 0 20px rgba(34,197,94,0.6)" }}
              onClick={() => addAction("Saved Electricity", 3, 0.82)}
            >
              ⚡ Save Electricity
            </Button>
          </HStack>
        </Box>

        {/* ===== RECENT ACTIVITY WITH DELETE ===== */}
        <Box
          mt={8}
          p={6}
          borderRadius="2xl"
          bg="rgba(15,23,42,0.6)"
          backdropFilter="blur(14px)"
          border="1px solid rgba(255,255,255,0.08)"
          boxShadow="0 10px 30px rgba(0,0,0,0.4)"
        >
          <Heading size="sm" mb={4} color="white">
            🕒 Recent Activity
          </Heading>

          {actions.length === 0 && (
            <Text color="gray.400">No actions logged yet</Text>
          )}

          <VStack spacing={3} align="stretch">
            {actions.map((a) => (
              <Box
                key={a.id}
                p={4}
                borderRadius="lg"
                bg="rgba(255,255,255,0.04)"
                border="1px solid rgba(255,255,255,0.06)"
              >
                <HStack justify="space-between">
                  <Box>
                    <Text color="white" fontWeight="medium">
                      {a.action}
                    </Text>
                    <Text fontSize="xs" color="gray.400">
                      CO₂: {a.co2} kg
                    </Text>
                  </Box>

                  <Button
                    size="xs"
                    colorScheme="red"
                    onClick={() => deleteAction(a.id)}
                  >
                    Delete
                  </Button>
                </HStack>
              </Box>
            ))}
          </VStack>
        </Box>
      </motion.div>
    </Box>
  );
}
export default Dashboard;
