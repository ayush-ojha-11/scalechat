import { Router } from "express";
import {
  createDirect,
  getConversation,
  listConversations,
} from "./conversations.controller.js";
import {
  conversationIdSchema,
  createDirectConversationSchema,
  listConversationsSchema,
} from "./conversations.validation.js";
import { validate } from "../../shared/middleware/validate.middleware.js";
import { authenticate } from "../../shared/middleware/authenticate.middleware.js";

const router = Router();

router.post(
  "/direct",
  authenticate,
  validate(createDirectConversationSchema),
  createDirect,
);

router.get(
  "/",
  authenticate,
  validate(listConversationsSchema, "query"),
  listConversations,
);
router.get(
  "/:conversationId",
  authenticate,
  validate(conversationIdSchema, "params"),
  getConversation,
);
export default router;
