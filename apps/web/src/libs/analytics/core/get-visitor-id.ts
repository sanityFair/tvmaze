import { createId } from './create-id';
import { readStorage } from './read-storage';
import { writeStorage } from './write-storage';

const VISITOR_KEY = 'tvmaze_visitor_id';
const local = () => window.localStorage;

let visitorId: string | null = null;

const createVisitorId = (): string => {
  const id = createId();
  writeStorage(local, VISITOR_KEY, id);
  return id;
};

export const getVisitorId = (): string => {
  visitorId ??= readStorage(local, VISITOR_KEY) ?? createVisitorId();
  return visitorId;
};
