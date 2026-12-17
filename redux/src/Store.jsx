import{createStore} from 'redux';
let initialState={
    count : 0
}
function counter(state=initialState,action)
{
    if(action.type=="inc")
    {
        return {count:state.count+1}
    }
    else if(action.type=="dec")
    {
        return{count:state.count-1}
    }
    else if(action.type=="reset")
    {
        return {count:0}
    }else
        {
            

   return state;
        }
    }
    let store=createStore(counter)
    export default store;