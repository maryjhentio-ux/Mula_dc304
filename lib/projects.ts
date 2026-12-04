
export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "pc-track",
    name: "PC Track",
    description:
      "A Personal Collection Business Management System that helps manage customers, debts, payments, products, and inventory.",
  },
  {
    slug: "mary-jhens-coffee",
    name: "Mary Jhen's Coffee",
    description:
      "A Coffee Inventory Management System designed to organize coffee products, stock records, suppliers, and inventory movements.",
  },
  {
    slug: "my-mini-site",
    name: "My Mini Site",
    description:
      "A simple personal website created using React to display information about me and my projects.",
  },
];
