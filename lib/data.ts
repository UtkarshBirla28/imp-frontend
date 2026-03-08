import type { Restaurant } from "./types";

export const heartfeltQuotes = [
  {
    id: "q1",
    text: "You staying while i fall asleep is becoming my favorite little thing..",
  },
  {
    id: "q2",
    text: "Careful...if you keep being this sweet. I might start liking you a little more than planned.",
  },
  {
    id: "q3",
    text: "I mean everything Even if i don't say a word.",
  },
  {
    id: "q4",
    text: "Ek tera room and mera room and ek hamara room",
  },
  {
    id: "q5",
    text: "pagal hogye h ky apn dono?.",
  },
  {
    id: "q6",
    text: "Itna likh rhi hun itna toh smjh Utkarsh",
  },
  {
    id: "q7",
    text: "I am trusting you with all my heart",
  },
  {
    id: "q8",
    text: "Tu Aaj meeting chhod kr aaya ?",
  },
  {
    id: "q9",
    text: "I just want rest Love, Care, Pamper",
  },
  {
    id: "10",
    text: "Atleast uska hath pkd kr uske shoulder pr sar rkhti Atleast thode time ke liye sab bhul jati",
  },
  {
    id: "11",
    text: "Utkarsh, What u Like ? Ok i will bring me",
  },
  {
    id: "q12",
    text: "When u r in love U brocome Kind calm Peaceful",
  },
  {
    id: "q13",
    text: "When u r in love U brocome Kind calm Peaceful",
  },
  {
    id: "q14",
    text: "I Miss You Mendak",
  },
  {
    id: "q15",
    text: "I Love You",
  },
  {
    id: "q16",
    text: "I know",
  },
  {
    id: "q17",
    text: "Thodu sa namak dalna",
  },
  {
    id: "q18",
    text: "Oii hath kt jaega kakdi upr se pakad",
  },
  {
    id: "q19",
    text: "U THERE ?",
  },
  {
    id: "q20",
    text: "LMNOPQRSTUVWX",
  },
  {
    id: "q21",
    text: "Tujhe jo theek lge wo kr, VC nhi chlega",
  },
  {
    id: "q22",
    text: "Yk everything Utkarsh",
  },
];

export const defaultPromises = [
  {
    id: "1",
    text: "I won't  say bad thing's to Ekta",
    completed: false,
  },
  {
    id: "2",
    text: "I will never disrespect her or hurt her feelings",
    completed: false,
  },
  {
    id: "3",
    text: "I will understand your silence",
    completed: false,
  },
  {
    id: "4",
    text: "I will be patient with you, i will wait for you",
    completed: false,
  },
  {
    id: "5",
    text: "I wiill always love you",
    completed: false,
  },
  { id: "6", text: "I will never bring anything from past", completed: false },
  {
    id: "7",
    text: "We will have our own home where i will make a beautiful garden for you, which will be full of flowers",
    completed: false,
  },
];

export const restaurants: Restaurant[] = [
  {
    id: "r1",
    name: "Madouk",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
    cuisine: "Chinese and Thai",
  },
  {
    id: "r2",
    name: "Black Jack",
    image:
      "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=400&h=300&fit=crop",
    cuisine: "American",
  },
  {
    id: "r3",
    name: "Movie",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop",
    cuisine: "Entertainment",
  },
  {
    id: "r4",
    name: "Sushi",
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&h=300&fit=crop",
    cuisine: "Japanese",
  },
  {
    id: "r5",
    name: "Chidiya ghar",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop",
    cuisine: "Fun",
  },
  {
    id: "r6",
    name: "Night Walk",
    image:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=400&h=300&fit=crop",
    cuisine: "Romantic?",
  },
  {
    id: "r7",
    name: "Coffee",
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=300&fit=crop",
    cuisine: "Cozy",
  },
  {
    id: "r8",
    name: "Watermelon Roll",
    image:
      "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=400&h=300&fit=crop",
    cuisine: "Something new",
  },
  {
    id: "r9",
    name: "Ground Baking",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400&h=300&fit=crop",
    cuisine: "Italian",
  },
];

export const dateRange = Array.from({ length: 14 }, (_, i) => {
  const date = new Date(2025, 2, 14 + i); // March 14-27
  return {
    date,
    key: date.toISOString().split("T")[0],
    day: date.getDate(),
    weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
    month: date.toLocaleDateString("en-US", { month: "short" }),
    full: date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    }),
  };
});
