import { create } from 'zustand'

type attendaceItem = (
    {
        participantId: string,
        requestSent: boolean,
        requestFail: boolean,
    }
)
type setAttendaceItem = (
    {
        participantId: string,
        requestSent?: boolean,
        requestFail?: boolean,
    }
)
interface AttendanceMarkStore {
    attendList: attendaceItem[];
    hasAdded: (pid: string) => boolean;
    setList: (newprop: setAttendaceItem) => void;
    isInList: (pid: string) => attendaceItem | undefined;
}

//Used to save attendance marks for participant states across different events
//Resets on client page refresh
export const useAttendanceStore = create<AttendanceMarkStore>((set, get) => ({
    attendList: [],

    //to check if a participants checked status has been added to the list
    hasAdded: (pid) => {return get().attendList.some((item: attendaceItem) => item.participantId === pid);},

    isInList: (pid) => {
        const foundCheck = get().attendList.find(item => item.participantId === pid);
        return foundCheck;
    },

    setList: (newprop: setAttendaceItem) => set((state) => {
        const baseobj: attendaceItem = {
            participantId: newprop.participantId,
            requestSent: false,
            requestFail: false
        }
        const addedprop = {...baseobj, ...newprop} //This is all wrong
        const exists: boolean = state.attendList.some((item: attendaceItem) => item.participantId === newprop.participantId);

        if (exists) {
            return {attendList: state.attendList.map((item: attendaceItem) => {
                if (item.participantId === newprop.participantId) {
                    return {...item, addedprop};
                } else {
                    return item;
                };
            }) };
        }
        else {
            return {attendList: [...state.attendList, {...baseobj, addedprop}]}
        }
    }),

}));
