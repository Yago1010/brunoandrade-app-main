import { collection, query, where, getDocs, orderBy } from "firebase/firestore";

import { db } from "../../app/config/firebase";

const PROTOCOLS_COLLECTION = "protocols";

export interface IProtocol {
  id: string;
  time: string;
  title: string;
  description: string;
  imageUrl?: string;
  isDaily?: boolean;
  isSleepMode?: boolean;
  needFocus?: boolean;
  order?: number;
  deleted?: boolean;
  createdAt: any;
  updatedAt: any;
}

export const protocolService = {
  async getAllProtocols(): Promise<IProtocol[]> {
    try {
      const protocolsRef = collection(db, PROTOCOLS_COLLECTION);
      const querySnapshot = await getDocs(protocolsRef);
      const protocols: IProtocol[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data() as IProtocol;
        if (data.deleted !== true) {
          protocols.push({
            id: doc.id,
            ...data,
          });
        }
      });

      return protocols.sort((a, b) => {
        if (a.order !== undefined && b.order !== undefined) {
          if (a.order !== b.order) {
            return a.order - b.order;
          }
        }
        if (a.order !== undefined && b.order === undefined) {
          return -1;
        }
        if (a.order === undefined && b.order !== undefined) {
          return 1;
        }
        return a.time.localeCompare(b.time);
      });
    } catch (error) {
      console.error("❌ [ProtocolService] Get all protocols error:", error);
      throw error;
    }
  },
};
