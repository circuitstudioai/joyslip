import type {State} from './engine.ts';
export interface Store {
 transact<T>(owner:string,fn:(state:State)=>Promise<{state:State;result:T;remove?:boolean;skipWrite?:boolean}>):Promise<T>;
 close():void;
}
