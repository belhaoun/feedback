import React from 'react';
import PropTypes from 'prop-types';
import Menu from './Menu';

function Pricing(props) {
  const { classes } = props;

  return (
      <div>
        <Menu />
      </div>
  );
}

Pricing.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default Pricing;
