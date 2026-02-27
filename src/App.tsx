import { useState } from 'react'
import css from './App.module.css'
import CafeInfo from "./components/cafeInfo/CafeInfo"
import Notification from './components/Notification/Notification'
import VoteOptions from "./components/voteOptions/VoteOptions"
import VoteStats from "./components/voteStats/VoteStats"
import type { Votes, VoteType } from './types/votes'

function App() {

  const [votes, setCounterVotes] = useState<Votes>({
    good: 0,
	  neutral: 0,
    bad: 0,
  })

  const totalVotes = votes.good + votes.neutral + votes.bad;
  const positiveRate = totalVotes
  ? Math.round((votes.good / totalVotes) * 100)
    : 0;
  
  const handleVote = (type: VoteType) => {
      setCounterVotes(votes => ({
      ...votes,
        [type]: votes[type] + 1,
      }));
  };
  const resetVotes = () => {
      setCounterVotes({
      good: 0,
      neutral: 0,
      bad: 0,
  });
  }

  return (
    <div className={css.app}>
      <CafeInfo />
      <VoteOptions onVote={ handleVote } onReset={ resetVotes } canReset={totalVotes > 0}/>
      {totalVotes > 0 && <VoteStats votes={votes} totalVotes={totalVotes} positiveRate={positiveRate} /> }
      {totalVotes === 0 && <Notification />}
    </div>
  )
}

export default App;
