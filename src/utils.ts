import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ContactFormData } from "@/types";
import * as emailjs from "@emailjs/browser";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Converts a project name into its screenshot folder name. */
function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const projectPreviews = (() => {
  const modules = import.meta.glob<{ default: string }>(
    "@/assets/projects/**/*.{png,jpg,jpeg,webp}",
    { eager: true },
  );
  const previews: Record<string, string[]> = {};

  Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([path, mod]) => {
      const parts = path.split("/");
      const folder = slugify(parts[parts.length - 2]);

      if (!previews[folder]) previews[folder] = [];
      previews[folder].push(mod.default);
    });

  return previews;
})();

/** Returns screenshot URLs from the folder matching the project name. */
export function getProjectPreviews(name: string): string[] {
  return projectPreviews[slugify(name)] ?? [];
}

export async function sendEmail(email: ContactFormData): Promise<boolean> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

  return new Promise((resolve) => {
    emailjs
      .send(serviceId, templateId, email, {
        publicKey: publicKey,
      })
      .then(() => {
        resolve(true);
      })
      .catch((e) => {
        console.error(e);
        resolve(false);
      });
  });
}
