/**
 * Tech logos rendered on the faces of the hero orb.
 *
 * The SVG sources come from `simple-icons` and are imported as raw strings so
 * only the icons we actually use end up in the bundle.
 */
import apacheKafkaSvg from "simple-icons/icons/apachekafka.svg?raw";
import bootstrapSvg from "simple-icons/icons/bootstrap.svg?raw";
import djangoSvg from "simple-icons/icons/django.svg?raw";
import dockerSvg from "simple-icons/icons/docker.svg?raw";
import firebaseSvg from "simple-icons/icons/firebase.svg?raw";
import flutterSvg from "simple-icons/icons/flutter.svg?raw";
import githubSvg from "simple-icons/icons/github.svg?raw";
import gitSvg from "simple-icons/icons/git.svg?raw";
import javascriptSvg from "simple-icons/icons/javascript.svg?raw";
import linuxSvg from "simple-icons/icons/linux.svg?raw";
import mysqlSvg from "simple-icons/icons/mysql.svg?raw";
import nodeSvg from "simple-icons/icons/nodedotjs.svg?raw";
import odooSvg from "simple-icons/icons/odoo.svg?raw";
import phpSvg from "simple-icons/icons/php.svg?raw";
import postgresqlSvg from "simple-icons/icons/postgresql.svg?raw";
import pythonSvg from "simple-icons/icons/python.svg?raw";
import reactSvg from "simple-icons/icons/react.svg?raw";
import redisSvg from "simple-icons/icons/redis.svg?raw";
import tailwindSvg from "simple-icons/icons/tailwindcss.svg?raw";
import typescriptSvg from "simple-icons/icons/typescript.svg?raw";

export interface TechLogo {
  name: string;
  /** Brand colour, used for the panel glow and the shards. */
  color: string;
  /** Raw SVG markup of a 24x24 icon. */
  svg: string;
}

export const techLogos: TechLogo[] = [
  { name: "React", color: "#61DAFB", svg: reactSvg },
  { name: "TypeScript", color: "#3178C6", svg: typescriptSvg },
  { name: "JavaScript", color: "#F7DF1E", svg: javascriptSvg },
  { name: "Tailwind CSS", color: "#06B6D4", svg: tailwindSvg },
  { name: "Bootstrap", color: "#7952B3", svg: bootstrapSvg },
  { name: "Flutter", color: "#02569B", svg: flutterSvg },
  { name: "Firebase", color: "#DD2C00", svg: firebaseSvg },
  { name: "Python", color: "#3776AB", svg: pythonSvg },
  { name: "Django", color: "#092E20", svg: djangoSvg },
  { name: "Node.js", color: "#5FA04E", svg: nodeSvg },
  { name: "PHP", color: "#777BB4", svg: phpSvg },
  { name: "MySQL", color: "#4479A1", svg: mysqlSvg },
  { name: "PostgreSQL", color: "#4169E1", svg: postgresqlSvg },
  { name: "Docker", color: "#6172FF", svg: dockerSvg },
  { name: "Redis", color: "#FF4438", svg: redisSvg },
  { name: "Apache Kafka", color: "#231F20", svg: apacheKafkaSvg },
  { name: "Odoo", color: "#714B67", svg: odooSvg },
  { name: "Linux", color: "#FCC624", svg: linuxSvg },
  { name: "Git", color: "#F03C2E", svg: gitSvg },
  { name: "GitHub", color: "#181717", svg: githubSvg },
];

/** Extracts the `d` attribute of the first `<path>` in a raw SVG string. */
export function extractPathData(svg: string): string {
  const match = svg.match(/<path[^>]*\sd="([^"]+)"/);
  return match ? match[1] : "";
}

/** Mixes a hex colour towards white so dark logos stay legible on the orb. */
export function lighten(hex: string, amount = 0.45): string {
  const value = hex.replace("#", "");
  const num = parseInt(value, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  const mix = (channel: number) =>
    Math.round(channel + (255 - channel) * amount)
      .toString(16)
      .padStart(2, "0");
  return `#${mix(r)}${mix(g)}${mix(b)}`;
}
