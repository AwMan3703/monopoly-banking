import "@/css/index.css"
import type {Transaction} from "@/classes.ts";
import {selfUser} from "@/frontend.tsx";
import UserRecord from "@/components/UserRecord.tsx";

export default function TransactionRecord({transaction} : {transaction: Transaction}) {
    const isOutgoing = transaction.initiator === selfUser
    return (
        <div className={"transaction-record glass"}>
            <span className={`balance ${isOutgoing ? "negative" : "positive"}`}>{transaction.amount}</span>
            <div style={{display:"flex",alignItems:"center"}}>
                <span className={"text-secondary"}>{isOutgoing ? "to" : "by"}</span>
                &nbsp;
                <UserRecord user={isOutgoing ? transaction.recipient : transaction.initiator} showUserOptions={false} />
            </div>
            <span className={"text-secondary"}>{`${transaction.timestamp.getHours()} : ${transaction.timestamp.getMinutes()}`}</span>
        </div>
    )
}