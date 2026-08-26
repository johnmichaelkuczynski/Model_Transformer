import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { CLIENT_ROUTES, renderClientDocument } from "./seo";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  app.use(express.static(distPath, { index: false }));

  app.get(CLIENT_ROUTES, async (req, res, next) => {
    try {
      const template = await fs.promises.readFile(path.resolve(distPath, "index.html"), "utf-8");
      const isHomePage = req.path === "/";
      const document = renderClientDocument(template, req, isHomePage);

      res.status(200).type("html").send(document);
    } catch (error) {
      next(error);
    }
  });

  app.use("*", (_req, res) => {
    res.status(404).type("text").send("Not Found");
  });
}
