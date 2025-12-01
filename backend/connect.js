import { connect } from "mongoose";

export function connectToMongoDB(url) {
  return connect(url);
}
