import type { Painting } from "../types";

import amursHunt from "../assets/images/france/amurs-hunt.jpg";
import ladyWithADog from "../assets/images/france/lady-with-a-dog.jpg";
import procedure from "../assets/images/france/procedure.jpg";
import rose from "../assets/images/france/rose.jpg";
import birdsMeal from "../assets/images/france/birds-meal.jpg";
import landscapeWithFish from "../assets/images/france/landscape-with-fish.jpg";

import overTheCity from "../assets/images/germany/over-the-city.jpg";
import chicks from "../assets/images/germany/chicks.jpg";
import amongTheLeaves from "../assets/images/germany/among-the-leaves.jpg";
import brightBird from "../assets/images/germany/bright-bird.jpg";
import woodpeckers from "../assets/images/germany/woodpeckers.jpg";
import bigWater from "../assets/images/germany/big-water.jpg";

import wildBeast from "../assets/images/england/wild-beast.jpg";
import rockyShore from "../assets/images/england/rocky-shore.jpg";
import riverAndMountains from "../assets/images/england/river-and-mountains.jpg";
import whiteParrot from "../assets/images/england/white-parrot.jpg";
import nightFish from "../assets/images/england/night-fish.jpg";
import gingerCat from "../assets/images/england/ginger-cat.jpg";

export const paintings: Painting[] = [
  {
    id: "france-01",
    title: "Охота Амура",
    artist: "Марсель Руссо",
    country: "france",
    medium: "Холст, масло",
    size: "50x80",
    price: 14500,
    image: amursHunt,
  },
  {
    id: "france-02",
    title: "Дама с собачкой",
    artist: "Анри Селин",
    country: "france",
    medium: "Акрил, бумага",
    size: "50x80",
    price: 16500,
    image: ladyWithADog,
  },
  {
    id: "france-03",
    title: "Процедура",
    artist: "Франсуа Дюпон",
    country: "france",
    medium: "Цветная литография",
    size: "40x60",
    price: 20000,
    image: procedure,
  },
  {
    id: "france-04",
    title: "Роза",
    artist: "Луи Детуш",
    country: "france",
    medium: "Бумага, акрил",
    size: "50x80",
    price: 12000,
    image: rose,
  },
  {
    id: "france-05",
    title: "Птичья трапеза",
    artist: "Франсуа Дюпон",
    country: "france",
    medium: "Цветная литография",
    size: "40x60",
    price: 22500,
    image: birdsMeal,
  },
  {
    id: "france-06",
    title: "Пейзаж с рыбой",
    artist: "Пьер Моранж",
    country: "france",
    medium: "Цветная литография",
    size: "40x60",
    price: 20000,
    image: landscapeWithFish,
  },
  {
    id: "germany-01",
    title: "Над городом",
    artist: "Курт Вернер",
    country: "germany",
    medium: "Цветная литография",
    size: "40x60",
    price: 16000,
    image: overTheCity,
  },
  {
    id: "germany-02",
    title: "Птенцы",
    artist: "Макс Рихтер",
    country: "germany",
    medium: "Холст, масло",
    size: "50x80",
    price: 14500,
    image: chicks,
  },
  {
    id: "germany-03",
    title: "Среди листьев",
    artist: "Мартин Майер",
    country: "germany",
    medium: "Цветная литография",
    size: "40x60",
    price: 20000,
    image: amongTheLeaves,
  },
  {
    id: "germany-04",
    title: "Яркая птица",
    artist: "Герман Беккер",
    country: "germany",
    medium: "Цветная литография",
    size: "40x60",
    price: 13000,
    image: brightBird,
  },
  {
    id: "germany-05",
    title: "Дятлы",
    artist: "Вульф Бауэр",
    country: "germany",
    medium: "Бумага, акрил",
    size: "50x80",
    price: 20000,
    image: woodpeckers,
  },
  {
    id: "germany-06",
    title: "Большие воды",
    artist: "Вальтер Хартманн",
    country: "germany",
    medium: "Бумага, акрил",
    size: "50x80",
    price: 23000,
    image: bigWater,
  },
  {
    id: "england-01",
    title: "Дикий зверь",
    artist: "Пол Смит",
    country: "england",
    medium: "Акварель, бумага",
    size: "50x80",
    price: 19500,
    image: wildBeast,
  },
  {
    id: "england-02",
    title: "Скалистый берег",
    artist: "Джон Уайт",
    country: "england",
    medium: "Цветная литография",
    size: "40x60",
    price: 17500,
    image: rockyShore,
  },
  {
    id: "england-03",
    title: "Река и горы",
    artist: "Джим Уотсон",
    country: "england",
    medium: "Акварель, бумага",
    size: "50x80",
    price: 20500,
    image: riverAndMountains,
  },
  {
    id: "england-04",
    title: "Белый попугай",
    artist: "Юджин Зиллион",
    country: "england",
    medium: "Цветная литография",
    size: "40x60",
    price: 15500,
    image: whiteParrot,
  },
  {
    id: "england-05",
    title: "Ночная рыба",
    artist: "Эрик Гиллман",
    country: "england",
    medium: "Бумага, акрил",
    size: "50x80",
    price: 12500,
    image: nightFish,
  },
  {
    id: "england-06",
    title: "Рыжий кот",
    artist: "Альфред Барр",
    country: "england",
    medium: "Цветная литография",
    size: "40x60",
    price: 21000,
    image: gingerCat,
  },
];
