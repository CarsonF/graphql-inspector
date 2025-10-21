import { OctokitInstance } from './types.cjs';
type UpdateCheckRunOptions = Required<Pick<NonNullable<Parameters<OctokitInstance['rest']['checks']['update']>[0]>, 'conclusion' | 'output'>>;
export declare function updateCheckRun(octokit: OctokitInstance, checkId: number, { conclusion, output }: UpdateCheckRunOptions): Promise<void>;
export {};
