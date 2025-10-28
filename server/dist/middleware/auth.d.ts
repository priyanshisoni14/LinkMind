import type { Request, Response, NextFunction } from 'express';
declare const authprotect: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export default authprotect;
//# sourceMappingURL=auth.d.ts.map