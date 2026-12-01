import React, { useReducer } from 'react'

const initialState = {
    coins:0,
    level:1,
    bonus:0
}
function reducer(state, action){
    switch(action.type){
        case "COLLECT_COIN":
                return {...state, coins:state.coins+1}
        case "LOSS_COIN":
                return {...state, coins:state.coins-1}

        case "COLLECT_5_COINS":
                return {...state, coins:state.coins+5}
        case "BONUS":
                return {...state, bonus:state.bonus+10}
        case "LEVEL_UP":
                state = {...state, coins:state.coins+state.bonus, bonus:0}
                if(state.coins >= 50){
                    return {...state, level:state.level+1, coins:state.coins-50}
                }else{
                    state
                }
        default:
            return state
    }
}
const GameCoinCollector = () => {
    const [state, dispatch] = useReducer(reducer,initialState)
    console.log(state)
    function handleLevelUp (){
          const totalCoins = state.coins + state.bonus

        if (totalCoins >= 50) {
            dispatch({ type: "LEVEL_UP" })
            alert("Congratulations! Level Up 🎉")
        } else {
            alert(`Coins are not sufficient! You need ${50 - totalCoins} more coins.`)
        }
      
    }
  return (
    <div style={{height:"90vh"}}>
        <h1>GameCoinCollector</h1>
        <h2>COIN : {state.coins}</h2>
        <h2>LEVEL : {state.level}</h2>

        <h3>BONUS COINS : {state.bonus}</h3>
        <button onClick={()=>dispatch({type:"COLLECT_COIN"})}>Collect Coin</button>
        <button onClick={()=>dispatch({type:"LOSS_COIN"})}>Loss Coin</button>
        <button onClick={()=>dispatch({type:"COLLECT_5_COINS"})}>COLLECT 5 COINS</button>
        <button onClick={()=>dispatch({type:"BONUS"})}>BONUS</button>
        <button onClick={handleLevelUp}>LEVEL UP</button>
        <button onClick={()=>{}}>RESET</button>

    </div>
  )
}

export default GameCoinCollector