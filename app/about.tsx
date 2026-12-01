"use client";

import { useState } from "react";

type About = {
  name: String;
  birth: String;
  strand: String;
  place_of_birth: String;
  place_of_residence: String;
  hobbies: String;
  interests: String;
};

const about: About[] = [
  {
    name: "Zendrei Martin Jac A. Perales",
    birth: "March 2, 2007",
    strand: "Bachelor of Science in Information Technology",
    place_of_birth: "Cotabato City, Maguindanao",
    place_of_residence: "Davao City, Davao del Sur",
    hobbies: "Singing, Learning Programming",
    interests: "Anime, Music, Video Games, Food, Travel",
  },
];

function AboutItem({
  name,
  birth,
  strand,
  place_of_birth,
  place_of_residence,
  hobbies,
  interests,
}: About) {
  return (
    <>
      <h1>About Me</h1>
      <div>
        <h3 className="text-lg font-semibold">Name: </h3>
        <p>{name}</p>
        <h3 className="text-lg font-semibold">Date of Birth: </h3>
        <p>{birth}</p>
        <h3 className="text-lg font-semibold">Strand: </h3>
        <p>{strand}</p>
        <h3 className="text-lg font-semibold">Birthplace: </h3>
        <p>{place_of_birth}</p>
        <h3 className="text-lg font-semibold">Residence: </h3>
        <p>{place_of_residence}</p>
        <h3 className="text-lg font-semibold">Hobbies: </h3>
        <p>{hobbies}</p>
        <h3 className="text-lg font-semibold">Interests: </h3>
        <p>{interests}</p>
      </div>
    </>
  );
}

export default function Home() {}
