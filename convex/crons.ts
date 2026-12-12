import {cronJobs,makeFunctionReference} from 'convex/server';
const crons=cronJobs();
crons.interval('weekly-buddy-tick',{minutes:1},makeFunctionReference<'action'>('delivery:tick'),{});
export default crons;
