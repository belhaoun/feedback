import React from 'react';
import PropTypes from 'prop-types';

function Pricing(props) {
  const { classes } = props;

  return (
    <React.Fragment>
      <h1>Hello Word !</h1>
    </React.Fragment>
  );
}

Pricing.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default Pricing;
