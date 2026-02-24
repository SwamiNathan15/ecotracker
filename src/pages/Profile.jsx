import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

import {
  Box,
  Button,
  Input,
  Heading,
  Text,
  VStack,
  Avatar,
  useToast,
  useColorModeValue,
} from "@chakra-ui/react";

function Profile() {
  const { user } = useAuth();
  const toast = useToast();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [photo, setPhoto] = useState("");

  const cardBg = useColorModeValue("white", "gray.800");

  // Load profile
  useEffect(() => {
    if (!user) return;

    const loadProfile = async () => {
      const ref = doc(db, "users", user.uid, "profile", "info");
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data();
        setName(data.name || "");
        setBio(data.bio || "");
        setPhoto(data.photo || "");
      }
    };

    loadProfile();
  }, [user]);

  // Save profile
  const saveProfile = async () => {
    if (!user) return;

    await setDoc(doc(db, "users", user.uid, "profile", "info"), {
      name,
      bio,
      photo,
      email: user.email,
    });

    toast({
      title: "Profile Updated",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <Box maxW="500px" mx="auto" mt={10} p={6} bg={cardBg} borderRadius="lg">
      <VStack spacing={4}>
        <Heading size="md">User Profile</Heading>

        <Avatar size="xl" src={photo} />

        <Input
          placeholder="Profile Photo URL"
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
        />

        <Input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          placeholder="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <Text fontSize="sm" color="gray.500">
          Email: {user?.email}
        </Text>

        <Button colorScheme="green" width="100%" onClick={saveProfile}>
          Save Profile
        </Button>
      </VStack>
    </Box>
  );
}

export default Profile;
