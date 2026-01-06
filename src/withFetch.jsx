import React from "react";

const withFetch = (WrappedComponent) => {

    class withFetch extends React.Component {
        constructor(props){
            super(props);
            this.state = {
                movies : [],
            };
        }

        componentDidMount(){
            fetch('https://json-faker.onrender.com/movies')
            .then(response => response.json())
            .then((data) => {
                console.log(data, 'data');
                this.setState({
                    movies: data.movies
                });
            });
           // .catch(err=> console.log(err));
        }

        render(){
            return <>
                {this.state.movies.length>0 && 
                    <WrappedComponent movies={this.state.movies}></WrappedComponent>
                }
            </>
        }
    }

    return withFetch;
}

export default withFetch;