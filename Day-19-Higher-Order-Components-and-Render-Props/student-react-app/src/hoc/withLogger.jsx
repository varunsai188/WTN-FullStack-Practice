import { useEffect } from "react";

function withLogger(WrappedComponent) {
  function WithLogger(props) {
    useEffect(() => {
      console.log(
        `${WrappedComponent.name} component mounted`
      );

      return () => {
        console.log(
          `${WrappedComponent.name} component unmounted`
        );
      };
    }, []);

    return <WrappedComponent {...props} />;
  }

  WithLogger.displayName =
    `withLogger(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;

  return WithLogger;
}

export default withLogger;