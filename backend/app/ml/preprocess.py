# ---------------------------------------------------------------------------
# EdgeGuardian — Feature preprocessing (INTERFACE ONLY)
# ---------------------------------------------------------------------------
# Turns raw network-flow records into the numeric feature vector expected by
# the LightGBM model. This is the architecture/contract only — the actual
# feature engineering is intentionally left unimplemented for now.
# ---------------------------------------------------------------------------
from typing import Any, Dict, List


class Preprocessor:
    """
    Transforms raw flow features into the model's input vector.

    When the real model is integrated, the fitted scaler / feature-order
    metadata (saved alongside the LightGBM model) will be loaded here so that
    inference-time preprocessing matches training exactly.
    """

    def __init__(self) -> None:
        # TODO(ml): load any persisted preprocessing artifacts here
        # (e.g. feature order list, scaler) that were saved at training time.
        self._ready = False

    def transform(self, raw_features: Dict[str, Any]) -> List[float]:
        """
        Convert a raw feature mapping into an ordered numeric vector.

        NOT IMPLEMENTED — returns the interface contract only. The future
        implementation will validate/scale/order features to match training.
        """
        raise NotImplementedError(
            "Feature preprocessing is not implemented yet. "
            "This is the interface the LightGBM integration will fill in."
        )
