import React, { useId } from 'react'

function UseIdForm() {

    const user_name_Id = useId()
    const user_pass_Id = useId()

    return (
        <div>
            <form action="">

                {/* <label htmlFor={user_name_Id}>Name :</label>
                <input type="text" id={user_name_Id} />
                <label htmlFor={user_pass_Id}>Password :</label>
                <input type="password" id={user_pass_Id} /> */}

                <label htmlFor={`${user_name_Id}-username`}>Name :</label>
                <input type="text" id={`${user_name_Id}-username`} />
                <label htmlFor={`${user_pass_Id}-Password`}>Password :</label>
                <input type="password" id={`${user_pass_Id}-Password`} />
            </form>
        </div>
    )
}

export default UseIdForm
