import { Router, type IRouter } from "express";
import healthRouter from "./health";
import searchRouter from "./search";
import reportRouter from "./report";

const router: IRouter = Router();

router.use(healthRouter);
router.use(searchRouter);
router.use(reportRouter);

export default router;
