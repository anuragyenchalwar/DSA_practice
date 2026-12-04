/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */

var createCounter = function (init) {


    let copy = init
    return {
        increment: function () {
            
            return ++copy;
        },

        decrement: function () {
            return --copy;

        },
        reset: function () {
            return copy = init;

        }
    }
    
};

